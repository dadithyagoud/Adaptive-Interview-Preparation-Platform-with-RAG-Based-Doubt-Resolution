package com.prepai.platform.service;

import com.prepai.platform.dto.ChatRequest;
import com.prepai.platform.dto.ChatResponse;
import com.prepai.platform.entity.AssessmentResult;
import com.prepai.platform.entity.KnowledgeChunk;
import com.prepai.platform.entity.Source;
import com.prepai.platform.entity.Topic;
import com.prepai.platform.entity.User;
import com.prepai.platform.entity.UserTopicProgress;
import com.prepai.platform.repository.AssessmentResultRepository;
import com.prepai.platform.repository.KnowledgeChunkRepository;
import com.prepai.platform.repository.SourceRepository;
import com.prepai.platform.repository.TopicRepository;
import com.prepai.platform.repository.UserRepository;
import com.prepai.platform.repository.UserTopicProgressRepository;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class ChatService {

    private final KnowledgeChunkRepository knowledgeChunkRepository;
    private final UserRepository userRepository;
    private final UserTopicProgressRepository userTopicProgressRepository;
    private final AssessmentResultRepository assessmentResultRepository;
    private final TopicRepository topicRepository;
    private final SourceRepository sourceRepository;

    private static final double MIN_RELEVANCE_SCORE = 3.0;

    private static final Set<String> STOP_WORDS = new HashSet<>(Arrays.asList(
            "a", "an", "the", "and", "or", "but", "if", "then", "else", "when", "at", "from",
            "by", "for", "with", "about", "against", "between", "into", "through", "during",
            "before", "after", "above", "below", "to", "of", "in", "on", "what", "whats",
            "is", "are", "how", "why", "can", "could", "should", "would", "does", "do", "did",
            "done", "have", "has", "had", "many", "much", "left", "remaining", "complete",
            "completed", "finish", "finished", "want", "need", "know",
            "explain", "tell", "me", "my", "i", "am", "we", "you", "your", "currently", "studying",
            "diagnosed", "weak", "areas", "area", "please", "provide", "clear", "step",
            "strategy", "foundational", "conceptual", "principles", "outline", "key", "must",
            "practice", "just", "completed", "diagnostic", "assessment", "interconnect",
            "traps", "avoid", "question", "questions", "missed", "study", "mod", "module",
            "modules", "topic", "topics", "subject", "subjects", "os", "system", "systems", "operating",
            "give", "breakdown", "difference", "compare", "vs", "versus", "work", "works", "happen",
            "happens", "mean", "means", "simple", "analogy", "real", "world", "trade", "offs",
            "common", "interview", "answer", "correct", "technical", "mechanism", "alternatives",
            "fail", "concrete", "define", "definition", "sources", "source", "cite", "citation",
            "citations", "reference", "references", "rag", "using", "use"
    ));

    private static final Pattern GREETING_PATTERN = Pattern.compile(
            "^(?:hi+|hey+|hello+|hola|yo|sup|good\\s+(?:morning|afternoon|evening)|how\\s+are\\s+you|who\\s+are\\s+you|help)[!?.\\s]*$",
            Pattern.CASE_INSENSITIVE
    );

    private static final Pattern THANKS_PATTERN = Pattern.compile(
            "^(?:thanks|thank\\s+you|thx|ty|ok|okay|cool|got\\s+it|nice|bye|goodbye)[!?.\\s]*$",
            Pattern.CASE_INSENSITIVE
    );

    private static final Pattern NON_CS_PATTERN = Pattern.compile(
            "\\b(recipe|cook|cooking|food|restaurant|movie|actor|cricket|football|weather|horoscope|celebrity|song|sing|dance|astrology)\\b",
            Pattern.CASE_INSENSITIVE
    );

    private static final Pattern EXPLICIT_TOPIC_ID_PATTERN = Pattern.compile(
            "\\b((?:(?:os|dbms|cn|oops)-mod-|db-[bia]|cn-[bia]|oop-[bia])\\d+)\\b",
            Pattern.CASE_INSENSITIVE
    );

    private static final Pattern MODULE_NUMBER_PATTERN = Pattern.compile(
            "\\b(?:(os|dbms|cn|oops)[-_]?mod[-_]?|mod[-_]?|module\\s+)(\\d+)\\b",
            Pattern.CASE_INSENSITIVE
    );

    private static final Pattern MENTOR_GUIDANCE_PATTERN = Pattern.compile(
            "\\b(what should i (?:study|revise|learn|focus)|what to (?:study|revise|learn)|next module|am i ready|readiness|my progress|how (?:am i doing|much have i|many (?:modules|topics))|which (?:modules|topics)|what (?:did|have) i (?:finish|complete|completed|cover|covered)|completed (?:modules|topics)|modules (?:did i |have i )?(?:complete|completed|finish|finished|left|remaining)|study plan|my score|my target|recommend)\\b",
            Pattern.CASE_INSENSITIVE
    );

    public ChatService(KnowledgeChunkRepository knowledgeChunkRepository,
                       UserRepository userRepository,
                       UserTopicProgressRepository userTopicProgressRepository,
                       AssessmentResultRepository assessmentResultRepository,
                       TopicRepository topicRepository,
                       SourceRepository sourceRepository) {
        this.knowledgeChunkRepository = knowledgeChunkRepository;
        this.userRepository = userRepository;
        this.userTopicProgressRepository = userTopicProgressRepository;
        this.assessmentResultRepository = assessmentResultRepository;
        this.topicRepository = topicRepository;
        this.sourceRepository = sourceRepository;
    }

    public ChatResponse processQuery(ChatRequest request) {
        return processQuery(request, null);
    }

    public ChatResponse processQuery(ChatRequest request, Long userId) {
        String query = request.getMessage() != null ? request.getMessage().trim() : "";
        if (query.isBlank()) {
            return new ChatResponse(
                    "Ask me any CS question (OS, DBMS, CN, or OOPs), or ask what to study next.",
                    false,
                    Collections.emptyList()
            );
        }

        // 1. Natural greeting & small-talk handling (no RAG, no error messages)
        if (GREETING_PATTERN.matcher(query).matches()) {
            StudentContext student = loadStudentContext(userId, request.getSubjectId());
            String namePart = (student.authenticated && student.fullName != null && !student.fullName.isBlank())
                    ? " " + student.fullName.split("\\s+")[0]
                    : "";
            return new ChatResponse(
                    "Hi" + namePart + "! Ask me any CS topic or interview question, and I'll give you a direct answer. If you ever want textbook sources or deeper notes, just say \"with sources\" or \"deep dive\".",
                    false,
                    Collections.emptyList()
            );
        }

        if (THANKS_PATTERN.matcher(query).matches()) {
            return new ChatResponse(
                    "You're welcome! Let me know if you have another question.",
                    false,
                    Collections.emptyList()
            );
        }

        // 2. Domain guardrail
        if (NON_CS_PATTERN.matcher(query).find()) {
            return new ChatResponse(
                    "I can help with Computer Science topics (Operating Systems, DBMS, Computer Networks, OOPs) and your study progress. What technical topic would you like to ask about?",
                    false,
                    Collections.emptyList()
            );
        }

        StudentContext student = loadStudentContext(userId, request.getSubjectId());
        String queryLower = query.toLowerCase();

        // 3. Mentor / Study-Guidance Intent (student progress, readiness, next module)
        if (isMentorGuidanceIntent(queryLower)) {
            String effectiveScope = detectExplicitSubjectInQuery(queryLower, request.getSubjectId());
            return handleMentorGuidance(student, effectiveScope);
        }

        // 4. Load candidate chunks
        List<KnowledgeChunk> candidateChunks = loadCandidateChunks(request.getSubjectId());
        if (candidateChunks.isEmpty()) {
            return new ChatResponse(
                    "Knowledge base is not loaded yet. Please check backend database seeding.",
                    false,
                    Collections.emptyList()
            );
        }

        Set<String> explicitTopicIds = extractExplicitTopicIds(query, request.getSubjectId());
        String broadSubjectTopicId = detectBroadSubjectTopicId(queryLower);
        if (broadSubjectTopicId != null) {
            explicitTopicIds.add(broadSubjectTopicId);
        }
        List<String> queryTokens = extractQueryTokens(query);

        boolean isMissedQuestion = queryLower.contains("i missed this interview question")
                || (queryLower.contains("correct technical answer") && queryLower.contains("alternatives"));
        boolean isRevisionStrategy = queryLower.contains("revision strategy")
                || queryLower.contains("diagnosed weak")
                || queryLower.contains("weak areas")
                || queryLower.contains("weak in these modules")
                || (queryLower.contains("interconnect") && queryLower.contains("principles"));
        boolean wantsRagOrDetails = isMissedQuestion || isRevisionStrategy || wantsRagSourcesOrDetails(queryLower);

        // 5. Match explicit topic IDs and rank candidate chunks (with typo tolerance)
        final List<ScoredChunk> explicitMatches = new ArrayList<>();
        if (!explicitTopicIds.isEmpty()) {
            for (String tid : explicitTopicIds) {
                candidateChunks.stream()
                        .filter(c -> tid.equalsIgnoreCase(c.getTopicId()) || tid.equalsIgnoreCase(c.getId()))
                        .findFirst()
                        .ifPresent(c -> explicitMatches.add(new ScoredChunk(c, 100.0)));
            }
        }

        List<ScoredChunk> matchedScored = explicitMatches;
        if (matchedScored.isEmpty() || !isRevisionStrategy) {
            List<ScoredChunk> scored = rankChunks(queryLower, queryTokens, candidateChunks, explicitTopicIds);
            if (!scored.isEmpty()) {
                int limit = isRevisionStrategy ? 6 : 3;
                matchedScored = scored.stream().limit(limit).collect(Collectors.toList());
            }
        }

        if (matchedScored.isEmpty()) {
            return buildHonestNotFoundResponse();
        }

        // 6. Only compute/attach RAG citations when user asked for RAG/sources/walkthrough/revision
        List<ChatResponse.Citation> citations = Collections.emptyList();
        if (wantsRagOrDetails) {
            Map<String, Source> sourceMap = sourceRepository.findAll().stream()
                    .collect(Collectors.toMap(Source::getId, s -> s, (a, b) -> a));
            citations = buildCitations(matchedScored, sourceMap);
        }

        if (isRevisionStrategy && matchedScored.size() > 1) {
            return synthesizeRevisionStrategy(matchedScored, citations, student);
        }

        if (isMissedQuestion) {
            return synthesizeMissedQuestionAnswer(query, matchedScored, citations);
        }

        if (wantsRagOrDetails) {
            return synthesizeDetailedRagAnswer(query, queryTokens, matchedScored, citations, student);
        }

        // 7. Default Simple Direct Mode: tell ONLY what the user asked, cleanly and concisely, without RAG clutter
        return synthesizeSimpleDirectAnswer(query, queryLower, queryTokens, matchedScored, broadSubjectTopicId != null);
    }

    private boolean wantsRagSourcesOrDetails(String queryLower) {
        return queryLower.contains("source") || queryLower.contains("cite") || queryLower.contains("citation")
                || queryLower.contains("reference") || queryLower.contains("use rag") || queryLower.contains("with rag")
                || queryLower.contains("walkthrough") || queryLower.contains("deep dive") || queryLower.contains("in detail")
                || queryLower.contains("detailed") || queryLower.contains("trade-off") || queryLower.contains("trade off")
                || queryLower.contains("interview questions") || queryLower.contains("pitfall");
    }

    private boolean isMentorGuidanceIntent(String queryLower) {
        if (MENTOR_GUIDANCE_PATTERN.matcher(queryLower).find()) {
            return true;
        }
        return (queryLower.contains("ready for") || queryLower.contains("next step") || queryLower.contains("what next"))
                && !queryLower.contains("page") && !queryLower.contains("thread");
    }

    private ChatResponse synthesizeSimpleDirectAnswer(
            String query,
            String queryLower,
            List<String> queryTokens,
            List<ScoredChunk> matched,
            boolean forceCoreIntro) {

        KnowledgeChunk primary = matched.get(0).chunk;
        String topicId = primary.getTopicId();

        // Check if this is a broad "What is <topic>?" / "Explain <topic>" question
        boolean isCompareQuery = queryLower.contains(" vs ") || queryLower.contains("difference")
                || queryLower.contains("compare") || queryLower.contains("better than");

        // Find the `-core` chunk for this topic if user asked a broad definition question
        if (!isCompareQuery && topicId != null) {
            KnowledgeChunk coreChunk = matched.stream()
                    .map(sc -> sc.chunk)
                    .filter(c -> (topicId + "-core").equalsIgnoreCase(c.getId()))
                    .findFirst()
                    .orElse(null);

            if (coreChunk != null && (forceCoreIntro || isBroadTopicQuery(queryTokens, coreChunk))) {
                String intro = extractPlainIntro(coreChunk.getContent());
                if (!intro.isBlank()) {
                    return new ChatResponse(intro, null, true, Collections.emptyList());
                }
            }
        }

        // Otherwise extract ONLY the 1-2 sentences that directly answer the specific question
        String direct = extractFocusedSentences(queryLower, queryTokens, matched, isCompareQuery ? 2 : 2);
        return new ChatResponse(direct, null, true, Collections.emptyList());
    }

    private boolean isBroadTopicQuery(List<String> queryTokens, KnowledgeChunk coreChunk) {
        if (queryTokens.isEmpty() || queryTokens.size() > 4) return false;
        Set<String> titleWords = tokenizeToSet(coreChunk.getTopic() + " " + coreChunk.getTitle());
        long titleHits = queryTokens.stream()
                .filter(qt -> titleWords.stream().anyMatch(tw -> tokenMatches(qt, tw)))
                .count();
        return titleHits >= Math.max(1, queryTokens.size() - 1);
    }

    private String extractPlainIntro(String content) {
        if (content == null || content.isBlank()) return "";
        int kpIdx = content.indexOf("\n\nKey Points:");
        String intro = kpIdx > 0 ? content.substring(0, kpIdx) : content;
        return intro.trim();
    }

    private ChatResponse synthesizeDetailedRagAnswer(
            String query,
            List<String> queryTokens,
            List<ScoredChunk> matched,
            List<ChatResponse.Citation> citations,
            StudentContext student) {

        KnowledgeChunk primary = matched.get(0).chunk;
        String directBody = extractFocusedSentences(query.toLowerCase(), queryTokens, matched, 3);

        StringBuilder reply = new StringBuilder();
        reply.append("**").append(primary.getTitle()).append("**\n\n").append(directBody);

        String mentorLine = buildMentorNote(primary.getTopicId(), primary.getTopic(), student);
        if (mentorLine != null) {
            reply.append("\n\n").append(mentorLine);
        }

        StringBuilder details = new StringBuilder();
        details.append("**Module:** ").append(primary.getTopic()).append(" (").append(primary.getSection()).append(")\n\n");
        details.append(primary.getContent());
        if (matched.size() > 1 && !matched.get(1).chunk.getId().equals(primary.getId())) {
            KnowledgeChunk sec = matched.get(1).chunk;
            details.append("\n\n---\n**Related Context — ").append(sec.getTitle()).append(":**\n").append(sec.getContent());
        }

        return new ChatResponse(reply.toString().trim(), details.toString().trim(), true, citations);
    }

    private ChatResponse synthesizeMissedQuestionAnswer(
            String query,
            List<ScoredChunk> matched,
            List<ChatResponse.Citation> citations) {

        KnowledgeChunk primary = matched.get(0).chunk;
        List<String> tokens = extractQueryTokens(query);
        String focused = extractFocusedSentences(query.toLowerCase(), tokens, matched, 3);

        String reply = "**" + primary.getTopic() + "**\n\n" + focused;
        return new ChatResponse(reply.trim(), primary.getContent(), true, citations);
    }

    private ChatResponse synthesizeRevisionStrategy(
            List<ScoredChunk> matched,
            List<ChatResponse.Citation> citations,
            StudentContext student) {

        Map<String, KnowledgeChunk> byTopic = new LinkedHashMap<>();
        for (ScoredChunk sc : matched) {
            String key = sc.chunk.getTopicId() != null ? sc.chunk.getTopicId() : sc.chunk.getId();
            byTopic.putIfAbsent(key, sc.chunk);
        }

        List<KnowledgeChunk> uniqueTopics = new ArrayList<>(byTopic.values());
        Set<String> companyPriority = getPriorityTopicIdsForCompany(student.targetCompany);

        StringBuilder reply = new StringBuilder();
        reply.append(student.authenticated
                ? "### Targeted Revision Plan for " + formatCompanyLabel(student.targetCompany) + "\n\n"
                : "### Targeted Weak-Area Revision Plan\n\n");

        int step = 1;
        for (KnowledgeChunk c : uniqueTopics) {
            String tid = c.getTopicId();
            boolean done = tid != null && student.completedTopicIds.contains(tid);
            boolean prio = tid != null && companyPriority.contains(tid);
            String badge = done ? " (Completed)" : (prio ? " (High Priority)" : "");
            reply.append(step++).append(". **").append(c.getTopic()).append("**").append(badge)
                 .append("\n   ").append(firstSentence(c.getContent())).append("\n");
        }

        StringBuilder details = new StringBuilder();
        for (KnowledgeChunk c : uniqueTopics) {
            details.append("**").append(c.getTitle()).append("** (").append(c.getSection()).append(")\n")
                   .append(c.getContent()).append("\n\n");
        }

        return new ChatResponse(reply.toString().trim(), details.toString().trim(), true, citations);
    }

    private String extractFocusedSentences(String queryLower, List<String> queryTokens, List<ScoredChunk> matched, int maxSentences) {
        List<ScoredSentence> sentences = new ArrayList<>();
        int maxChunks = Math.min(2, matched.size());

        for (int ci = 0; ci < maxChunks; ci++) {
            KnowledgeChunk chunk = matched.get(ci).chunk;
            String content = chunk.getContent();
            if (content == null || content.isBlank()) continue;

            String[] rawParts = content.split("\\n+|(?<=[.!?])\\s+(?=[A-Z0-9`])");
            for (int si = 0; si < rawParts.length; si++) {
                String s = rawParts[si].trim().replaceFirst("^[•\\-*]\\s*", "");
                if (s.length() < 18 || s.startsWith("Key Points:") || s.startsWith("Q:")) continue;
                s = s.replaceFirst("^A:\\s*", "");

                String sLower = s.toLowerCase();
                Set<String> sWords = tokenizeToSet(sLower);
                double score = (ci == 0 ? 1.5 : 0.5);
                for (String token : queryTokens) {
                    if (sLower.contains(token) || sWords.stream().anyMatch(w -> tokenMatches(token, w))) {
                        score += 3.5;
                    }
                }
                if ((queryLower.contains("vs") || queryLower.contains("difference") || queryLower.contains("compare"))
                        && (sLower.contains("whereas") || sLower.contains("while ") || sLower.contains(";") || sLower.contains("instead of"))) {
                    score += 2.5;
                }
                sentences.add(new ScoredSentence(s, score, ci * 100 + si));
            }
        }

        if (sentences.isEmpty()) {
            return extractPlainIntro(matched.get(0).chunk.getContent());
        }

        sentences.sort((a, b) -> {
            int cmp = Double.compare(b.score, a.score);
            return cmp != 0 ? cmp : Integer.compare(a.order, b.order);
        });

        List<ScoredSentence> chosen = new ArrayList<>();
        Set<String> seen = new HashSet<>();
        for (ScoredSentence ss : sentences) {
            if (chosen.size() >= maxSentences) break;
            if (seen.add(ss.text)) {
                chosen.add(ss);
            }
        }
        chosen.sort(Comparator.comparingInt(s -> s.order));

        return chosen.stream()
                .map(s -> s.text)
                .collect(Collectors.joining(" "));
    }

    private ChatResponse handleMentorGuidance(StudentContext student, String subjectId) {
        String normalizedScope = normalizeSubjectScope(subjectId);
        if (!student.authenticated) {
            String starter = switch (normalizedScope != null ? normalizedScope : "all") {
                case "dbms" -> "Begin with SQL Joins, Normalization (3NF/BCNF), or B+ Tree Indexing & MVCC.";
                case "cn" -> "Begin with OSI/TCP-IP Models, IP Subnetting, or TCP 3-Way Handshake & Congestion Control.";
                case "oops" -> "Begin with Classes & Memory Lifecycle, Runtime Polymorphism, or SOLID Principles.";
                case "os" -> "Begin with Process vs Threads, Mutexes & Semaphores, or Paging & TLB.";
                default -> "Pick any CS track (OS, DBMS, CN, or OOPs) from your dashboard and start with a quick diagnostic.";
            };
            return new ChatResponse(
                    "Sign in so I can check your target company, completed modules, and diagnostic score. " + starter,
                    false,
                    Collections.emptyList()
            );
        }

        List<Topic> scopedTopics;
        String scopeLabel;
        if (normalizedScope != null) {
            scopedTopics = topicRepository.findBySubjectIdOrderBySortOrderAsc(normalizedScope);
            scopeLabel = formatSubjectLabel(normalizedScope);
        } else {
            List<Topic> allModular = topicRepository.findAll().stream()
                    .filter(t -> t.getId() != null && t.getId().contains("-mod-"))
                    .sorted(Comparator.comparing(Topic::getSubjectId).thenComparingInt(Topic::getSortOrder))
                    .collect(Collectors.toList());
            if (!allModular.isEmpty()) {
                scopedTopics = allModular;
                scopeLabel = "active CS modules";
            } else {
                scopedTopics = topicRepository.findBySubjectIdOrderBySortOrderAsc("os");
                scopeLabel = formatSubjectLabel("os");
            }
        }

        if (scopedTopics.isEmpty()) {
            scopedTopics = topicRepository.findBySubjectIdOrderBySortOrderAsc("os");
            scopeLabel = formatSubjectLabel("os");
        }

        List<Topic> completed = scopedTopics.stream()
                .filter(t -> student.completedTopicIds.contains(t.getId()))
                .collect(Collectors.toList());
        List<Topic> pending = scopedTopics.stream()
                .filter(t -> !student.completedTopicIds.contains(t.getId()))
                .collect(Collectors.toList());

        Set<String> priorityIds = getPriorityTopicIdsForCompany(student.targetCompany, normalizedScope);
        List<Topic> recommended = pending.stream()
                .sorted((a, b) -> {
                    boolean aPrio = priorityIds.contains(a.getId());
                    boolean bPrio = priorityIds.contains(b.getId());
                    if (aPrio != bPrio) return aPrio ? -1 : 1;
                    int orderCmp = Integer.compare(a.getSortOrder(), b.getSortOrder());
                    return orderCmp != 0 ? orderCmp : a.getSubjectId().compareTo(b.getSubjectId());
                })
                .limit(3)
                .collect(Collectors.toList());

        String firstName = student.fullName != null && !student.fullName.isBlank()
                ? student.fullName.split("\\s+")[0] : "there";
        String companyLabel = formatCompanyLabel(student.targetCompany);
        int targetCutoff = getCompanyCutoff(student.targetCompany);

        StringBuilder reply = new StringBuilder();
        reply.append("Hi ").append(firstName).append(" — you have completed **")
             .append(completed.size()).append("/").append(scopedTopics.size())
             .append("** ").append(scopeLabel).append(" for **")
             .append(companyLabel).append("** (target: ").append(targetCutoff).append("%).");

        if (student.latestAssessment != null) {
            reply.append(" Your latest ").append(formatSubjectLabel(student.latestAssessment.getSubjectId()))
                 .append(" diagnostic is **").append(student.latestAssessment.getPercentage())
                 .append("%** (").append(student.latestAssessment.getDiagnosedLevel()).append(").");
        }

        if (!recommended.isEmpty()) {
            reply.append("\n\nNext up for your target:\n");
            for (Topic t : recommended) {
                String tag = normalizedScope == null ? "[" + t.getSubjectId().toUpperCase() + "] " : "";
                reply.append("• ").append(tag).append("**").append(t.getTitle()).append("**\n");
            }
        }

        return new ChatResponse(reply.toString().trim(), true, Collections.emptyList());
    }

    private String buildMentorNote(String topicId, String topicTitle, StudentContext student) {
        if (!student.authenticated || topicId == null) return null;
        if (student.completedTopicIds.contains(topicId)) {
            return "*Mentor Note:* You've already completed **" + topicTitle + "**—use this as a quick refresher.";
        }
        Set<String> priorityIds = getPriorityTopicIdsForCompany(student.targetCompany);
        if (priorityIds.contains(topicId)) {
            return "*Mentor Note:* **" + topicTitle + "** is high priority for **" + formatCompanyLabel(student.targetCompany) + "** interviews.";
        }
        return null;
    }

    private List<KnowledgeChunk> loadCandidateChunks(String subjectId) {
        if (subjectId != null && !subjectId.isBlank() && !"all".equalsIgnoreCase(subjectId.trim())) {
            List<KnowledgeChunk> filtered = knowledgeChunkRepository.findBySubjectId(subjectId.trim().toLowerCase());
            if (!filtered.isEmpty()) return filtered;
        }
        return knowledgeChunkRepository.findAll();
    }

    private List<ScoredChunk> rankChunks(String queryLower, List<String> queryTokens,
                                         List<KnowledgeChunk> pool, Set<String> explicitTopicIds) {
        boolean prefersCompare = queryLower.contains(" vs ") || queryLower.contains("difference")
                || queryLower.contains("compare") || queryLower.contains("trade-off") || queryLower.contains("why");
        boolean prefersQa = queryLower.contains("missed this interview question") || queryLower.contains("pitfall");

        List<ScoredChunk> scored = new ArrayList<>();
        for (KnowledgeChunk chunk : pool) {
            double score = computeRelevanceScore(queryLower, queryTokens, chunk, explicitTopicIds);
            if (score >= MIN_RELEVANCE_SCORE) {
                if (prefersCompare && chunk.getId().endsWith("-compare")) {
                    score += 4.0;
                } else if (prefersQa && chunk.getId().endsWith("-qa")) {
                    score += 3.0;
                } else if (!prefersCompare && !prefersQa && chunk.getId().endsWith("-core")) {
                    score += 2.0;
                }
                scored.add(new ScoredChunk(chunk, score));
            }
        }
        scored.sort((a, b) -> Double.compare(b.score, a.score));
        return scored;
    }

    private double computeRelevanceScore(String queryLower, List<String> queryTokens,
                                         KnowledgeChunk chunk, Set<String> explicitTopicIds) {
        double score = 0.0;
        String idLower = chunk.getId() != null ? chunk.getId().toLowerCase() : "";
        String topicIdLower = chunk.getTopicId() != null ? chunk.getTopicId().toLowerCase() : "";
        String titleLower = chunk.getTitle() != null ? chunk.getTitle().toLowerCase() : "";
        String topicLower = chunk.getTopic() != null ? chunk.getTopic().toLowerCase() : "";
        String kcLower = chunk.getKeyConcepts() != null ? chunk.getKeyConcepts().toLowerCase() : "";
        String contentLower = chunk.getContent() != null ? chunk.getContent().toLowerCase() : "";

        if (!explicitTopicIds.isEmpty() && (explicitTopicIds.contains(topicIdLower) || explicitTopicIds.contains(idLower))) {
            score += 45.0;
        }
        if (!idLower.isEmpty() && queryLower.contains(idLower)) score += 40.0;
        if (!topicLower.isEmpty() && queryLower.contains(topicLower)) score += 24.0;
        if (!titleLower.isEmpty() && queryLower.contains(titleLower)) score += 20.0;

        for (String kp : parseKeyPoints(kcLower)) {
            if (kp.contains(" ") && kp.length() > 4 && queryLower.contains(kp)) {
                score += 14.0;
            }
        }

        Set<String> titleWords = tokenizeToSet(titleLower + " " + topicLower);
        Set<String> conceptWords = tokenizeToSet(kcLower);
        Set<String> contentWords = tokenizeToSet(contentLower);

        for (String token : queryTokens) {
            if (titleWords.stream().anyMatch(w -> tokenMatches(token, w))) score += 6.0;
            if (conceptWords.stream().anyMatch(w -> tokenMatches(token, w))) score += 5.0;
            if (contentWords.stream().anyMatch(w -> tokenMatches(token, w))) score += 1.5;
        }

        return score;
    }

    private boolean tokenMatches(String a, String b) {
        if (a.equals(b)) return true;
        int minLen = Math.min(a.length(), b.length());
        int maxLen = Math.max(a.length(), b.length());
        // Require >= 6 chars for fuzzy typo tolerance so short CS acronyms/terms (oops, acid, join, fork, lock)
        // never falsely match unrelated words like "loops", "said", "coin", or "work".
        if (minLen < 6 || Math.abs(a.length() - b.length()) > 2) return false;
        int maxDist = maxLen >= 8 ? 2 : 1;
        return editDistance(a, b) <= maxDist;
    }

    private String detectBroadSubjectTopicId(String queryLower) {
        String stripped = queryLower
                .replaceAll("['’]", "")
                .replaceAll("^(?:what is|whats|what are|explain|define|tell me about|describe)\\s+", "")
                .replaceAll("\\b(?:with sources|with rag|use rag|in detail|deep dive|walkthrough|sources?)\\b", "")
                .replaceAll("[?!.,\\s]+$", "")
                .trim();
        return switch (stripped) {
            case "os", "operating system", "operating systems" -> "os-mod-1";
            case "dbms", "database management system", "database management systems", "databases" -> "dbms-mod-1";
            case "cn", "computer network", "computer networks", "networking" -> "cn-mod-1";
            case "oop", "oops", "object oriented programming", "object-oriented programming" -> "oops-mod-1";
            default -> null;
        };
    }

    private String detectExplicitSubjectInQuery(String queryLower, String requestSubjectId) {
        String normalized = normalizeSubjectScope(requestSubjectId);
        if (normalized != null) return normalized;
        if (queryLower.matches(".*\\b(dbms|database|databases)\\b.*")) return "dbms";
        if (queryLower.matches(".*\\b(cn|computer networks?|networking)\\b.*")) return "cn";
        if (queryLower.matches(".*\\b(oops?|object[-\\s]oriented)\\b.*")) return "oops";
        if (queryLower.matches(".*\\b(os|operating systems?)\\b.*")) return "os";
        return requestSubjectId;
    }

    private int editDistance(String a, String b) {
        int[][] dp = new int[a.length() + 1][b.length() + 1];
        for (int i = 0; i <= a.length(); i++) dp[i][0] = i;
        for (int j = 0; j <= b.length(); j++) dp[0][j] = j;
        for (int i = 1; i <= a.length(); i++) {
            for (int j = 1; j <= b.length(); j++) {
                int cost = a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1;
                dp[i][j] = Math.min(
                        Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1),
                        dp[i - 1][j - 1] + cost
                );
            }
        }
        return dp[a.length()][b.length()];
    }

    private ChatResponse buildHonestNotFoundResponse() {
        return new ChatResponse(
                "I'm not sure which CS topic you mean—could you rephrase or name the concept (like Paging, Deadlocks, ACID, or TCP)?",
                false,
                Collections.emptyList()
        );
    }

    private List<ChatResponse.Citation> buildCitations(List<ScoredChunk> matched, Map<String, Source> sourceMap) {
        List<ChatResponse.Citation> citations = new ArrayList<>();
        double topScore = matched.get(0).score;
        for (ScoredChunk sc : matched) {
            KnowledgeChunk chunk = sc.chunk;
            Source src = chunk.getSourceId() != null ? sourceMap.get(chunk.getSourceId()) : null;
            String sourceName = src != null ? src.getTitle() : "PrepAI Curated Interview Bank";
            int pct = topScore > 0 ? Math.min(99, Math.max(70, (int) Math.round((sc.score / Math.max(topScore, 15.0)) * 96))) : 85;
            citations.add(new ChatResponse.Citation(
                    chunk.getId(),
                    chunk.getTitle(),
                    sourceName + " (" + chunk.getSection() + ")",
                    chunk.getSourceId(),
                    pct
            ));
        }
        return citations;
    }

    private StudentContext loadStudentContext(Long userId, String subjectId) {
        if (userId == null || userId <= 0) return StudentContext.guest();
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) return StudentContext.guest();

        User user = userOpt.get();
        Set<String> completedIds = userTopicProgressRepository.findByUserId(userId).stream()
                .filter(UserTopicProgress::isCompleted)
                .map(UserTopicProgress::getTopicId)
                .collect(Collectors.toSet());

        String normalizedScope = normalizeSubjectScope(subjectId);
        Optional<AssessmentResult> latestOpt = normalizedScope != null
                ? assessmentResultRepository.findTopByUserIdAndSubjectIdOrderByCompletedAtDesc(userId, normalizedScope)
                : Optional.empty();
        if (latestOpt.isEmpty()) {
            List<AssessmentResult> all = assessmentResultRepository.findByUserIdOrderByCompletedAtDesc(userId);
            if (!all.isEmpty()) latestOpt = Optional.of(all.get(0));
        }

        return new StudentContext(
                true,
                user.getFullName(),
                user.getTargetCompany() != null ? user.getTargetCompany().toLowerCase() : "product",
                completedIds,
                latestOpt.orElse(null)
        );
    }

    private Set<String> extractExplicitTopicIds(String text, String subjectId) {
        Set<String> ids = new LinkedHashSet<>();
        Matcher idMatcher = EXPLICIT_TOPIC_ID_PATTERN.matcher(text);
        while (idMatcher.find()) ids.add(idMatcher.group(1).toLowerCase());

        String defaultPrefix = normalizeSubjectScope(subjectId);
        if (defaultPrefix == null) defaultPrefix = "os";

        Matcher modMatcher = MODULE_NUMBER_PATTERN.matcher(text);
        while (modMatcher.find()) {
            try {
                String explicitPrefix = modMatcher.group(1);
                String prefix = (explicitPrefix != null && !explicitPrefix.isBlank())
                        ? explicitPrefix.toLowerCase()
                        : defaultPrefix;
                int num = Integer.parseInt(modMatcher.group(2));
                if (num >= 1 && num <= 20) ids.add(prefix + "-mod-" + num);
            } catch (NumberFormatException ignored) {}
        }
        return ids;
    }

    private List<String> extractQueryTokens(String query) {
        return Arrays.stream(query.toLowerCase().split("[^a-zA-Z0-9_+]+"))
                .filter(t -> t.length() > 1 && !STOP_WORDS.contains(t))
                .distinct()
                .collect(Collectors.toList());
    }

    private Set<String> tokenizeToSet(String text) {
        if (text == null || text.isBlank()) return Collections.emptySet();
        return Arrays.stream(text.toLowerCase().split("[^a-zA-Z0-9_+]+"))
                .filter(t -> t.length() > 1)
                .collect(Collectors.toSet());
    }

    private List<String> parseKeyPoints(String keyConcepts) {
        if (keyConcepts == null || keyConcepts.isBlank()) return Collections.emptyList();
        String cleaned = keyConcepts.trim();
        if (cleaned.startsWith("[") && cleaned.endsWith("]")) {
            cleaned = cleaned.substring(1, cleaned.length() - 1);
        }
        List<String> points = new ArrayList<>();
        String[] parts = cleaned.split("\",\\s*\"|\",\"|',\\s*'|','");
        for (String part : parts) {
            String p = part.replaceAll("^[\"'\\[\\]\\s]+|[\"'\\[\\]\\s]+$", "").trim();
            if (!p.isBlank()) points.add(p);
        }
        return points;
    }

    private String firstSentence(String text) {
        if (text == null || text.isBlank()) return "";
        String clean = text.replaceAll("\\s+", " ").trim();
        int dot = clean.indexOf(". ");
        if (dot > 20 && dot < 220) return clean.substring(0, dot + 1);
        return clean.length() > 200 ? clean.substring(0, 197) + "..." : clean;
    }

    private Set<String> getPriorityTopicIdsForCompany(String companyType) {
        return getPriorityTopicIdsForCompany(companyType, null);
    }

    private Set<String> getPriorityTopicIdsForCompany(String companyType, String subjectId) {
        String ct = companyType != null ? companyType.toLowerCase() : "product";
        Set<String> all = switch (ct) {
            case "service" -> Set.of(
                    "os-mod-1", "os-mod-2", "os-mod-3", "os-mod-4", "os-mod-5", "os-mod-13", "os-mod-17",
                    "dbms-mod-1", "dbms-mod-2", "dbms-mod-3", "dbms-mod-4", "dbms-mod-7", "dbms-mod-11",
                    "cn-mod-1", "cn-mod-2", "cn-mod-3", "cn-mod-4", "cn-mod-7", "cn-mod-10", "cn-mod-11",
                    "oops-mod-1", "oops-mod-2", "oops-mod-3", "oops-mod-4", "oops-mod-5", "oops-mod-7"
            );
            case "fintech", "data" -> Set.of(
                    "os-mod-7", "os-mod-8", "os-mod-9", "os-mod-11", "os-mod-12", "os-mod-14", "os-mod-17", "os-mod-18",
                    "dbms-mod-4", "dbms-mod-5", "dbms-mod-7", "dbms-mod-9", "dbms-mod-10", "dbms-mod-11", "dbms-mod-12", "dbms-mod-13", "dbms-mod-14",
                    "cn-mod-7", "cn-mod-8", "cn-mod-9", "cn-mod-11", "cn-mod-12", "cn-mod-15",
                    "oops-mod-7", "oops-mod-8", "oops-mod-9", "oops-mod-10", "oops-mod-13", "oops-mod-14"
            );
            case "cloud", "startup" -> Set.of(
                    "os-mod-1", "os-mod-2", "os-mod-3", "os-mod-4", "os-mod-5", "os-mod-19", "os-mod-20",
                    "dbms-mod-8", "dbms-mod-9", "dbms-mod-10", "dbms-mod-11", "dbms-mod-14", "dbms-mod-15",
                    "cn-mod-4", "cn-mod-5", "cn-mod-6", "cn-mod-8", "cn-mod-9", "cn-mod-10", "cn-mod-12", "cn-mod-13", "cn-mod-14",
                    "oops-mod-6", "oops-mod-7", "oops-mod-9", "oops-mod-11", "oops-mod-12", "oops-mod-13", "oops-mod-15"
            );
            default -> Set.of(
                    "os-mod-6", "os-mod-7", "os-mod-8", "os-mod-9", "os-mod-10", "os-mod-11", "os-mod-12", "os-mod-14", "os-mod-15",
                    "dbms-mod-4", "dbms-mod-7", "dbms-mod-9", "dbms-mod-10", "dbms-mod-11", "dbms-mod-12", "dbms-mod-13", "dbms-mod-14",
                    "cn-mod-4", "cn-mod-6", "cn-mod-8", "cn-mod-9", "cn-mod-10", "cn-mod-11", "cn-mod-12", "cn-mod-13",
                    "oops-mod-4", "oops-mod-5", "oops-mod-6", "oops-mod-9", "oops-mod-10", "oops-mod-11", "oops-mod-12", "oops-mod-14", "oops-mod-15"
            );
        };

        String scope = normalizeSubjectScope(subjectId);
        if (scope == null) return all;
        String prefix = scope + "-mod-";
        return all.stream()
                .filter(id -> id.startsWith(prefix))
                .collect(Collectors.toSet());
    }

    private String normalizeSubjectScope(String subjectId) {
        if (subjectId == null) return null;
        String trimmed = subjectId.trim().toLowerCase();
        if (trimmed.isEmpty() || "all".equals(trimmed)) return null;
        return trimmed;
    }

    private String formatSubjectLabel(String subjectId) {
        if (subjectId == null) return "CS";
        return switch (subjectId.toLowerCase()) {
            case "os" -> "Operating Systems";
            case "dbms" -> "DBMS";
            case "cn" -> "Computer Networks";
            case "oops" -> "OOPs";
            default -> subjectId.toUpperCase();
        };
    }

    private int getCompanyCutoff(String companyType) {
        String ct = companyType != null ? companyType.toLowerCase() : "product";
        return switch (ct) {
            case "service" -> 60;
            case "cloud", "startup" -> 75;
            case "fintech", "data" -> 80;
            default -> 85;
        };
    }

    private String formatCompanyLabel(String companyType) {
        String ct = companyType != null ? companyType.toLowerCase() : "product";
        return switch (ct) {
            case "service" -> "IT Services / Campus";
            case "cloud" -> "Cloud & Infrastructure";
            case "startup" -> "High-Growth Startup";
            case "fintech", "data" -> "FinTech & Data Systems";
            default -> "Product-Based (FAANG / Tier-1)";
        };
    }

    private static class StudentContext {
        final boolean authenticated;
        final String fullName;
        final String targetCompany;
        final Set<String> completedTopicIds;
        final AssessmentResult latestAssessment;

        StudentContext(boolean authenticated, String fullName, String targetCompany,
                       Set<String> completedTopicIds, AssessmentResult latestAssessment) {
            this.authenticated = authenticated;
            this.fullName = fullName;
            this.targetCompany = targetCompany;
            this.completedTopicIds = completedTopicIds;
            this.latestAssessment = latestAssessment;
        }

        static StudentContext guest() {
            return new StudentContext(false, null, "product", Collections.emptySet(), null);
        }
    }

    private static class ScoredChunk {
        final KnowledgeChunk chunk;
        final double score;

        ScoredChunk(KnowledgeChunk chunk, double score) {
            this.chunk = chunk;
            this.score = score;
        }
    }

    private static class ScoredSentence {
        final String text;
        final double score;
        final int order;

        ScoredSentence(String text, double score, int order) {
            this.text = text;
            this.score = score;
            this.order = order;
        }
    }
}
