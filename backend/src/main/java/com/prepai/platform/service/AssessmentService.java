package com.prepai.platform.service;

import com.prepai.platform.dto.AssessmentResultResponse;
import com.prepai.platform.dto.AssessmentSubmissionRequest;
import com.prepai.platform.dto.QuestionDto;
import com.prepai.platform.entity.AssessmentResult;
import com.prepai.platform.entity.Question;
import com.prepai.platform.entity.Subject;
import com.prepai.platform.entity.Topic;
import com.prepai.platform.entity.UserTopicProgress;
import com.prepai.platform.repository.AssessmentResultRepository;
import com.prepai.platform.repository.QuestionRepository;
import com.prepai.platform.repository.SubjectRepository;
import com.prepai.platform.repository.TopicRepository;
import com.prepai.platform.repository.UserTopicProgressRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class AssessmentService {

    private final QuestionRepository questionRepository;
    private final AssessmentResultRepository assessmentResultRepository;
    private final TopicRepository topicRepository;
    private final UserTopicProgressRepository userTopicProgressRepository;
    private final SubjectRepository subjectRepository;

    private static final Map<String, Map<String, Set<String>>> SUBJECT_COMPANY_PRIORITIES = Map.of(
            "os", Map.of(
                    "product", Set.of("os-mod-6", "os-mod-7", "os-mod-8", "os-mod-9", "os-mod-10", "os-mod-11", "os-mod-12", "os-mod-14", "os-mod-15"),
                    "service", Set.of("os-mod-1", "os-mod-2", "os-mod-3", "os-mod-4", "os-mod-5", "os-mod-13", "os-mod-17"),
                    "data", Set.of("os-mod-7", "os-mod-8", "os-mod-9", "os-mod-11", "os-mod-12", "os-mod-14", "os-mod-17", "os-mod-18"),
                    "fintech", Set.of("os-mod-7", "os-mod-8", "os-mod-9", "os-mod-11", "os-mod-12", "os-mod-14", "os-mod-17", "os-mod-18"),
                    "cloud", Set.of("os-mod-1", "os-mod-2", "os-mod-3", "os-mod-4", "os-mod-5", "os-mod-19", "os-mod-20"),
                    "startup", Set.of("os-mod-1", "os-mod-2", "os-mod-3", "os-mod-4", "os-mod-5", "os-mod-19", "os-mod-20")
            ),
            "dbms", Map.of(
                    "product", Set.of("dbms-mod-4", "dbms-mod-7", "dbms-mod-9", "dbms-mod-10", "dbms-mod-11", "dbms-mod-12", "dbms-mod-13", "dbms-mod-14"),
                    "service", Set.of("dbms-mod-1", "dbms-mod-2", "dbms-mod-3", "dbms-mod-4", "dbms-mod-7", "dbms-mod-11"),
                    "data", Set.of("dbms-mod-4", "dbms-mod-5", "dbms-mod-7", "dbms-mod-9", "dbms-mod-10", "dbms-mod-11", "dbms-mod-12", "dbms-mod-13", "dbms-mod-14"),
                    "fintech", Set.of("dbms-mod-4", "dbms-mod-5", "dbms-mod-7", "dbms-mod-9", "dbms-mod-10", "dbms-mod-11", "dbms-mod-12", "dbms-mod-13", "dbms-mod-14"),
                    "cloud", Set.of("dbms-mod-8", "dbms-mod-9", "dbms-mod-10", "dbms-mod-11", "dbms-mod-14", "dbms-mod-15"),
                    "startup", Set.of("dbms-mod-4", "dbms-mod-8", "dbms-mod-9", "dbms-mod-11", "dbms-mod-12", "dbms-mod-14")
            ),
            "cn", Map.of(
                    "product", Set.of("cn-mod-4", "cn-mod-6", "cn-mod-8", "cn-mod-9", "cn-mod-10", "cn-mod-11", "cn-mod-12", "cn-mod-13"),
                    "service", Set.of("cn-mod-1", "cn-mod-2", "cn-mod-3", "cn-mod-4", "cn-mod-7", "cn-mod-10", "cn-mod-11"),
                    "data", Set.of("cn-mod-7", "cn-mod-8", "cn-mod-9", "cn-mod-11", "cn-mod-12", "cn-mod-15"),
                    "fintech", Set.of("cn-mod-7", "cn-mod-8", "cn-mod-9", "cn-mod-11", "cn-mod-12", "cn-mod-15"),
                    "cloud", Set.of("cn-mod-4", "cn-mod-5", "cn-mod-6", "cn-mod-8", "cn-mod-9", "cn-mod-10", "cn-mod-12", "cn-mod-13", "cn-mod-14"),
                    "startup", Set.of("cn-mod-4", "cn-mod-7", "cn-mod-8", "cn-mod-10", "cn-mod-11", "cn-mod-12", "cn-mod-13")
            ),
            "oops", Map.of(
                    "product", Set.of("oops-mod-4", "oops-mod-5", "oops-mod-6", "oops-mod-9", "oops-mod-10", "oops-mod-11", "oops-mod-12", "oops-mod-14", "oops-mod-15"),
                    "service", Set.of("oops-mod-1", "oops-mod-2", "oops-mod-3", "oops-mod-4", "oops-mod-5", "oops-mod-7"),
                    "data", Set.of("oops-mod-7", "oops-mod-8", "oops-mod-9", "oops-mod-10", "oops-mod-13", "oops-mod-14"),
                    "fintech", Set.of("oops-mod-7", "oops-mod-8", "oops-mod-9", "oops-mod-10", "oops-mod-13", "oops-mod-14"),
                    "cloud", Set.of("oops-mod-6", "oops-mod-7", "oops-mod-9", "oops-mod-11", "oops-mod-12", "oops-mod-13", "oops-mod-15"),
                    "startup", Set.of("oops-mod-4", "oops-mod-6", "oops-mod-9", "oops-mod-10", "oops-mod-11", "oops-mod-14", "oops-mod-15")
            )
    );

    public AssessmentService(QuestionRepository questionRepository,
                             AssessmentResultRepository assessmentResultRepository,
                             TopicRepository topicRepository,
                             UserTopicProgressRepository userTopicProgressRepository,
                             SubjectRepository subjectRepository) {
        this.questionRepository = questionRepository;
        this.assessmentResultRepository = assessmentResultRepository;
        this.topicRepository = topicRepository;
        this.userTopicProgressRepository = userTopicProgressRepository;
        this.subjectRepository = subjectRepository;
    }

    public List<QuestionDto> getDiagnosticQuestions(String subjectId, int count) {
        return getDiagnosticQuestions(subjectId, count, null);
    }

    public List<QuestionDto> getDiagnosticQuestions(String subjectId, int count, String companyType) {
        int limit = Math.max(5, Math.min(count, 30));

        if (companyType != null && !companyType.isBlank()) {
            List<Question> allQuestions = questionRepository.findBySubjectId(subjectId);
            if (!allQuestions.isEmpty()) {
                List<Question> filtered = selectCompanySpecificQuestions(allQuestions, subjectId, companyType, limit);
                return filtered.stream()
                        .map(q -> QuestionDto.fromEntity(q, false))
                        .collect(Collectors.toList());
            }
        }

        List<Question> questions = questionRepository.findRandomQuestionsBySubjectId(subjectId, limit);

        // Fallback if random native query returned empty (e.g. during initial setup)
        if (questions.isEmpty()) {
            questions = questionRepository.findBySubjectId(subjectId);
            if (questions.size() > limit) {
                Collections.shuffle(questions);
                questions = questions.subList(0, limit);
            }
        }

        return questions.stream()
                .map(q -> QuestionDto.fromEntity(q, false))
                .collect(Collectors.toList());
    }

    private List<Question> selectCompanySpecificQuestions(List<Question> allQuestions, String subjectId, String companyType, int limit) {
        String normalizedCompany = companyType.toLowerCase();
        String normalizedSubject = subjectId != null ? subjectId.toLowerCase() : "os";
        Set<String> priorityTopics = SUBJECT_COMPANY_PRIORITIES
                .getOrDefault(normalizedSubject, Collections.emptyMap())
                .getOrDefault(normalizedCompany, Collections.emptySet());

        List<String> preferredDifficulties = switch (normalizedCompany) {
            case "product", "data", "fintech" -> Arrays.asList("advanced", "intermediate");
            case "service" -> Arrays.asList("beginner", "intermediate");
            case "cloud", "startup" -> Arrays.asList("intermediate", "advanced");
            default -> Collections.emptyList();
        };

        if (preferredDifficulties.isEmpty()) {
            List<Question> shuffled = new ArrayList<>(allQuestions);
            Collections.shuffle(shuffled);
            return shuffled.subList(0, Math.min(limit, shuffled.size()));
        }

        // Tier 1: Matches both priority topic AND preferred difficulty
        List<Question> tier1 = new ArrayList<>();
        // Tier 2: Matches priority topic OR preferred difficulty
        List<Question> tier2 = new ArrayList<>();
        // Tier 3: Other questions
        List<Question> tier3 = new ArrayList<>();

        for (Question q : allQuestions) {
            boolean topicMatch = q.getTopicId() != null && priorityTopics.contains(q.getTopicId());
            boolean diffMatch = q.getDifficulty() != null && preferredDifficulties.contains(q.getDifficulty().toLowerCase());

            if (topicMatch && diffMatch) {
                tier1.add(q);
            } else if (topicMatch || diffMatch) {
                tier2.add(q);
            } else {
                tier3.add(q);
            }
        }

        Collections.shuffle(tier1);
        Collections.shuffle(tier2);
        Collections.shuffle(tier3);

        List<Question> result = new ArrayList<>(tier1);
        if (result.size() < limit) {
            result.addAll(tier2);
        }
        if (result.size() < limit) {
            result.addAll(tier3);
        }

        return result.subList(0, Math.min(limit, result.size()));
    }

    @Transactional
    public AssessmentResultResponse submitAssessment(Long userId, AssessmentSubmissionRequest request) {
        Map<Long, Integer> answers = request.getAnswers() != null ? request.getAnswers() : Collections.emptyMap();
        List<Long> questionIds = new ArrayList<>(answers.keySet());

        List<Question> questions = questionRepository.findAllById(questionIds);
        Map<Long, Question> questionMap = questions.stream()
                .collect(Collectors.toMap(Question::getId, q -> q));

        int score = 0;
        int totalQuestions = questions.size();

        Map<String, int[]> topicCounts = new HashMap<>(); // topic -> [correct, total]
        List<AssessmentResultResponse.AnswerReviewItem> reviewItems = new ArrayList<>();

        for (Question q : questions) {
            Integer selectedOption = answers.get(q.getId());
            boolean isCorrect = (selectedOption != null && selectedOption == q.getCorrectIndex());
            if (isCorrect) {
                score++;
            }

            topicCounts.putIfAbsent(q.getTopic(), new int[]{0, 0});
            int[] counts = topicCounts.get(q.getTopic());
            counts[1]++; // total in topic
            if (isCorrect) {
                counts[0]++; // correct in topic
            }

            List<String> options = Arrays.asList(q.getOptionA(), q.getOptionB(), q.getOptionC(), q.getOptionD());
            AssessmentResultResponse.AnswerReviewItem item = new AssessmentResultResponse.AnswerReviewItem(
                    q.getId(),
                    q.getQuestionText(),
                    options,
                    selectedOption,
                    q.getCorrectIndex(),
                    isCorrect,
                    q.getExplanation(),
                    q.getSourceCitation(),
                    q.getTopic(),
                    q.getTopicId()
            );
            item.setSourceId(q.getSourceId());
            reviewItems.add(item);
        }

        int percentage = totalQuestions > 0 ? (int) Math.round(((double) score / totalQuestions) * 100) : 0;
        String diagnosedLevel;
        if (percentage < 50) {
            diagnosedLevel = "beginner";
        } else if (percentage < 75) {
            diagnosedLevel = "intermediate";
        } else {
            diagnosedLevel = "advanced";
        }

        Map<String, AssessmentResultResponse.TopicScore> topicBreakdown = new HashMap<>();
        List<String> weakTopics = new ArrayList<>();
        List<String> strongTopics = new ArrayList<>();

        for (Map.Entry<String, int[]> entry : topicCounts.entrySet()) {
            String topicName = entry.getKey();
            int c = entry.getValue()[0];
            int t = entry.getValue()[1];
            int topicPct = t > 0 ? (int) Math.round(((double) c / t) * 100) : 0;

            topicBreakdown.put(topicName, new AssessmentResultResponse.TopicScore(t, c, topicPct));
            if (topicPct < 60) {
                weakTopics.add(topicName);
            } else if (topicPct >= 75) {
                strongTopics.add(topicName);
            }
        }

        Long assessmentId = null;
        if (userId != null && userId > 0) {
            AssessmentResult result = new AssessmentResult(
                    userId,
                    request.getSubjectId(),
                    score,
                    totalQuestions,
                    percentage,
                    diagnosedLevel
            );
            AssessmentResult saved = assessmentResultRepository.save(result);
            assessmentId = saved.getId();
        }

        Set<String> weakTopicIdSet = new LinkedHashSet<>();
        for (Question q : questions) {
            Integer selectedOption = answers.get(q.getId());
            boolean isCorrect = (selectedOption != null && selectedOption == q.getCorrectIndex());
            if (!isCorrect && q.getTopicId() != null && !q.getTopicId().isBlank()) {
                weakTopicIdSet.add(q.getTopicId());
            }
        }
        List<String> weakTopicIds = new ArrayList<>(weakTopicIdSet);

        AssessmentResultResponse response = new AssessmentResultResponse();
        response.setAssessmentId(assessmentId);
        response.setSubjectId(request.getSubjectId());
        response.setScore(score);
        response.setTotalQuestions(totalQuestions);
        response.setPercentage(percentage);
        response.setDiagnosedLevel(diagnosedLevel);
        response.setTopicBreakdown(topicBreakdown);
        response.setWeakTopics(weakTopics);
        response.setWeakTopicIds(weakTopicIds);
        response.setStrongTopics(strongTopics);
        response.setAnswersReview(reviewItems);

        if (request.getCompanyType() != null && !request.getCompanyType().isBlank()) {
            String ct = request.getCompanyType().toLowerCase();
            String subjectName = resolveSubjectName(request.getSubjectId());
            String focusAreas = resolveCompanyFocusSummary(request.getSubjectId(), ct);
            int cutoff = switch (ct) {
                case "product" -> 85;
                case "fintech", "data" -> 80;
                case "startup", "cloud" -> 75;
                case "service" -> 60;
                default -> 70;
            };
            String name = switch (ct) {
                case "product" -> "Product-Based (FAANG / Tier-1)";
                case "fintech", "data" -> "FinTech & Data Systems";
                case "startup" -> "High-Growth Tech Startup";
                case "cloud" -> "Networking, Cloud & Infrastructure";
                case "service" -> "Mass Recruiter / IT Services";
                default -> request.getCompanyType();
            };
            boolean qualified = percentage >= cutoff;
            String feedback;
            if (List.of("product", "fintech", "data", "startup", "cloud", "service").contains(ct)) {
                feedback = qualified
                        ? String.format("Passed the %d%% %s bar for %s! Strong command of %s.", cutoff, name, subjectName, focusAreas)
                        : String.format("Below the %d%% %s benchmark for %s. Focus on %s and review the missed modules below.", cutoff, name, subjectName, focusAreas);
            } else {
                feedback = qualified ? "Passed benchmark criteria." : "Below benchmark criteria.";
            }

            response.setCompanyType(ct);
            response.setCompanyName(name);
            response.setCompanyCutoff(cutoff);
            response.setCompanyQualified(qualified);
            response.setCompanyFeedback(feedback);
        }

        return response;
    }

    public List<QuestionDto> getTopicQuestions(String topicId, int count) {
        int limit = count > 0 ? count : 16;
        List<Question> questions = questionRepository.findRandomQuestionsByTopicId(topicId, limit);
        if (questions.isEmpty()) {
            questions = questionRepository.findByTopicId(topicId);
            if (questions.size() > limit) {
                Collections.shuffle(questions);
                questions = questions.subList(0, limit);
            }
        }
        return questions.stream()
                .map(q -> QuestionDto.fromEntity(q, false))
                .collect(Collectors.toList());
    }

    @Transactional
    public AssessmentResultResponse submitTopicAssessment(Long userId, String topicId, AssessmentSubmissionRequest request) {
        Map<Long, Integer> answers = request.getAnswers() != null ? request.getAnswers() : Collections.emptyMap();
        List<Long> questionIds = new ArrayList<>(answers.keySet());

        List<Question> questions = questionRepository.findAllById(questionIds);
        int score = 0;
        int totalQuestions = questions.size();
        List<AssessmentResultResponse.AnswerReviewItem> reviewItems = new ArrayList<>();
        List<String> weakConcepts = new ArrayList<>();

        for (Question q : questions) {
            Integer selectedOption = answers.get(q.getId());
            boolean isCorrect = (selectedOption != null && selectedOption == q.getCorrectIndex());
            if (isCorrect) {
                score++;
            } else {
                weakConcepts.add(q.getExplanation() != null ? q.getExplanation() : q.getQuestionText());
            }

            List<String> options = Arrays.asList(q.getOptionA(), q.getOptionB(), q.getOptionC(), q.getOptionD());
            AssessmentResultResponse.AnswerReviewItem item = new AssessmentResultResponse.AnswerReviewItem(
                    q.getId(),
                    q.getQuestionText(),
                    options,
                    selectedOption,
                    q.getCorrectIndex(),
                    isCorrect,
                    q.getExplanation(),
                    q.getSourceCitation(),
                    q.getTopic(),
                    q.getTopicId()
            );
            item.setSourceId(q.getSourceId());
            reviewItems.add(item);
        }

        int percentage = totalQuestions > 0 ? (int) Math.round(((double) score / totalQuestions) * 100) : 0;
        boolean passed = percentage >= 70;

        Optional<Topic> topicOpt = topicRepository.findById(topicId);
        String topicTitle = topicOpt.map(Topic::getTitle).orElse(topicId);
        String keyPoints = topicOpt.map(Topic::getKeyPoints).orElse("");
        String diagram = topicOpt.map(Topic::getDiagram).orElse("");
        String overview = topicOpt.map(Topic::getOverview).orElse("");

        if (userId != null && userId > 0 && passed) {
            Optional<UserTopicProgress> existing = userTopicProgressRepository.findByUserIdAndTopicId(userId, topicId);
            if (existing.isPresent()) {
                UserTopicProgress p = existing.get();
                p.setCompleted(true);
                p.setCompletedAt(java.time.LocalDateTime.now());
                userTopicProgressRepository.save(p);
            } else {
                UserTopicProgress p = new UserTopicProgress(userId, topicId, true);
                userTopicProgressRepository.save(p);
            }
        }

        String resolvedSubjectId = topicOpt.map(Topic::getSubjectId)
                .filter(s -> s != null && !s.isBlank())
                .orElseGet(() -> (request.getSubjectId() != null && !request.getSubjectId().isBlank())
                        ? request.getSubjectId()
                        : inferSubjectFromTopicId(topicId));

        AssessmentResultResponse response = new AssessmentResultResponse();
        response.setSubjectId(resolvedSubjectId);
        response.setTopicId(topicId);
        response.setTopicTitle(topicTitle);
        response.setPassed(passed);
        response.setScore(score);
        response.setTotalQuestions(totalQuestions);
        response.setPercentage(percentage);
        response.setDiagnosedLevel(percentage < 50 ? "beginner" : (percentage < 75 ? "intermediate" : "advanced"));
        response.setTargetedKeyPoints(keyPoints);
        response.setTargetedDiagram(diagram);
        response.setTargetedOverview(overview);
        response.setWeakConcepts(weakConcepts);
        response.setAnswersReview(reviewItems);

        return response;
    }

    public List<AssessmentResult> getUserAssessmentHistory(Long userId) {
        return assessmentResultRepository.findByUserIdOrderByCompletedAtDesc(userId);
    }

    private String resolveSubjectName(String subjectId) {
        if (subjectId == null || subjectId.isBlank()) return "Core CS";
        return subjectRepository.findById(subjectId.toLowerCase())
                .map(Subject::getName)
                .orElseGet(() -> switch (subjectId.toLowerCase()) {
                    case "os" -> "Operating Systems";
                    case "dbms" -> "Database Management Systems";
                    case "cn" -> "Computer Networks";
                    case "oops" -> "Object-Oriented Programming";
                    default -> subjectId.toUpperCase();
                });
    }

    private String resolveCompanyFocusSummary(String subjectId, String companyType) {
        String subj = subjectId != null ? subjectId.toLowerCase() : "os";
        return switch (subj) {
            case "dbms" -> switch (companyType) {
                case "service" -> "SQL queries, keys, normalization, and ACID fundamentals";
                case "data", "fintech" -> "B+ tree indexing, query plans, 2PL/MVCC isolation levels, and WAL recovery";
                default -> "joins, indexing internals, transaction isolation, and sharding/replication";
            };
            case "cn" -> switch (companyType) {
                case "service" -> "OSI/TCP-IP layers, IP addressing, DNS, and HTTP basics";
                case "cloud", "startup" -> "TCP congestion control, routing protocols, TLS, load balancing, and reverse proxies";
                default -> "subnetting, TCP mechanics, DNS/HTTP/TLS lifecycles, and network reliability";
            };
            case "oops" -> switch (companyType) {
                case "service" -> "classes, encapsulation, inheritance, and polymorphism basics";
                default -> "runtime polymorphism, SOLID principles, design patterns, and clean LLD trade-offs";
            };
            default -> switch (companyType) {
                case "service" -> "OS architecture, system calls, processes, and CPU scheduling basics";
                case "data", "fintech" -> "thread safety, mutex vs semaphore trade-offs, and virtual memory paging";
                case "cloud", "startup" -> "system calls, IPC, thread execution models, and storage I/O";
                default -> "concurrency, synchronization primitives, deadlocks, and virtual memory";
            };
        };
    }

    private String inferSubjectFromTopicId(String topicId) {
        if (topicId == null) return "os";
        String lower = topicId.toLowerCase();
        if (lower.startsWith("dbms-") || lower.startsWith("db-")) return "dbms";
        if (lower.startsWith("cn-")) return "cn";
        if (lower.startsWith("oops-") || lower.startsWith("oop-")) return "oops";
        return "os";
    }
}
