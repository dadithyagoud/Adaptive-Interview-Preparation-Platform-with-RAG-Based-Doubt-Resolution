package com.prepai.platform.seeder;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.prepai.platform.entity.KnowledgeChunk;
import com.prepai.platform.entity.Question;
import com.prepai.platform.entity.Source;
import com.prepai.platform.entity.Subject;
import com.prepai.platform.entity.Topic;
import com.prepai.platform.repository.KnowledgeChunkRepository;
import com.prepai.platform.repository.QuestionRepository;
import com.prepai.platform.repository.SourceRepository;
import com.prepai.platform.repository.SubjectRepository;
import com.prepai.platform.repository.TopicRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.InputStream;
import java.util.*;
import java.util.stream.Collectors;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DatabaseSeeder.class);
    private static final String DEFAULT_CURATED_SOURCE_ID = "prepai-curated-interview-bank";
    private static final List<String> CORE_SUBJECT_IDS = List.of("os", "dbms", "cn", "oops");

    private final SubjectRepository subjectRepository;
    private final SourceRepository sourceRepository;
    private final TopicRepository topicRepository;
    private final QuestionRepository questionRepository;
    private final KnowledgeChunkRepository knowledgeChunkRepository;
    private final ObjectMapper objectMapper;

    public DatabaseSeeder(SubjectRepository subjectRepository,
                          SourceRepository sourceRepository,
                          TopicRepository topicRepository,
                          QuestionRepository questionRepository,
                          KnowledgeChunkRepository knowledgeChunkRepository,
                          ObjectMapper objectMapper) {
        this.subjectRepository = subjectRepository;
        this.sourceRepository = sourceRepository;
        this.topicRepository = topicRepository;
        this.questionRepository = questionRepository;
        this.knowledgeChunkRepository = knowledgeChunkRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        upsertSubjects();
        Set<String> validSourceIds = upsertSources();
        upsertTopics(validSourceIds);
        upsertAllQuestions(validSourceIds);
        upsertKnowledgeChunks(validSourceIds);
    }

    private void upsertSubjects() {
        List<Subject> desiredSubjects = Arrays.asList(
                new Subject("os", "Operating Systems", "Process lifecycle, memory management, virtual memory, scheduling, and concurrency.", "Cpu"),
                new Subject("dbms", "Database Management Systems", "Relational algebra, SQL, normalization, indexing internals, and transaction isolation.", "Database"),
                new Subject("cn", "Computer Networks", "OSI & TCP/IP models, routing protocols, flow control, transport protocols, and socket programming.", "Network"),
                new Subject("oops", "Object-Oriented Programming", "Classes, inheritance, polymorphism, encapsulation, abstraction, and SOLID design principles.", "Code2")
        );

        List<Subject> toSave = new ArrayList<>();
        for (Subject desired : desiredSubjects) {
            Subject entity = subjectRepository.findById(desired.getId()).orElseGet(Subject::new);
            entity.setId(desired.getId());
            entity.setName(desired.getName());
            entity.setDescription(desired.getDescription());
            entity.setIconName(desired.getIconName());
            toSave.add(entity);
        }
        subjectRepository.saveAll(toSave);
        log.info("Synced {} core CS subjects in PostgreSQL.", toSave.size());
    }

    private Set<String> upsertSources() {
        Set<String> activeIds = new LinkedHashSet<>();
        try {
            ClassPathResource resource = new ClassPathResource("data/sources.json");
            try (InputStream is = resource.getInputStream()) {
                List<Map<String, Object>> rawSources = objectMapper.readValue(is, new TypeReference<>() {});
                List<Source> toSave = new ArrayList<>();

                for (Map<String, Object> raw : rawSources) {
                    String id = asString(raw.get("id"));
                    if (id == null || id.isBlank()) continue;

                    Source source = sourceRepository.findById(id).orElseGet(Source::new);
                    source.setId(id);
                    source.setTitle(asString(raw.get("title")));
                    source.setAuthors(asString(raw.get("authors")));
                    source.setEditionOrVersion(asString(raw.get("editionOrVersion")));
                    source.setType(asString(raw.get("type")));
                    source.setUrl(asString(raw.get("url")));
                    source.setNotes(asString(raw.get("notes")));

                    Object tagsObj = raw.get("subjectTags");
                    if (tagsObj instanceof List<?> tagList) {
                        String joined = tagList.stream()
                                .filter(Objects::nonNull)
                                .map(Object::toString)
                                .map(String::trim)
                                .filter(s -> !s.isEmpty())
                                .collect(Collectors.joining(","));
                        source.setSubjectTags(joined);
                    } else {
                        source.setSubjectTags(asString(tagsObj));
                    }

                    toSave.add(source);
                    activeIds.add(id);
                }

                sourceRepository.saveAll(toSave);

                List<Source> staleSources = sourceRepository.findAll().stream()
                        .filter(s -> !activeIds.contains(s.getId()))
                        .collect(Collectors.toList());
                if (!staleSources.isEmpty()) {
                    sourceRepository.deleteAll(staleSources);
                }

                log.info("Synced {} verified sources in PostgreSQL registry.", toSave.size());
            }
        } catch (Exception e) {
            log.error("Failed to sync sources registry: {}", e.getMessage(), e);
        }
        return activeIds;
    }

    private void upsertTopics(Set<String> validSourceIds) {
        List<String> scaffoldedSubjects = new ArrayList<>();
        for (String subjectId : CORE_SUBJECT_IDS) {
            String modulesPath = "data/" + subjectId + "_modules.json";
            if (new ClassPathResource(modulesPath).exists()) {
                upsertModulesFromJson(subjectId, modulesPath, validSourceIds);
            } else {
                scaffoldedSubjects.add(subjectId);
            }
        }

        if (!scaffoldedSubjects.isEmpty()) {
            upsertLegacyScaffoldedTopics(scaffoldedSubjects, validSourceIds);
        }
    }

    private void upsertAllQuestions(Set<String> validSourceIds) {
        for (String subjectId : CORE_SUBJECT_IDS) {
            String questionsPath = "data/" + subjectId + "_questions.json";
            if (new ClassPathResource(questionsPath).exists()) {
                upsertQuestionsFromJson(subjectId, questionsPath, validSourceIds);
            }
        }
    }

    private void upsertLegacyScaffoldedTopics(List<String> subjectIds, Set<String> validSourceIds) {
        List<Topic> scaffoldedTopics = new ArrayList<>();
        // Temporary fallback scaffolds until <subj>_modules.json lands for each subject
        if (subjectIds.contains("dbms")) {
            scaffoldedTopics.add(new Topic("db-b1", "dbms", "beginner", "Introduction to Databases", "Relational models, schemas, and relational DBMS architecture.", 10, 1));
            scaffoldedTopics.add(new Topic("db-b2", "dbms", "beginner", "ER Model and Relational Design", "Entities, relationships, cardinalities, and normalization mapping.", 12, 2));
            scaffoldedTopics.add(new Topic("db-b3", "dbms", "beginner", "Basic SQL Queries", "SELECT, WHERE, aggregate functions, GROUP BY, and HAVING.", 15, 3));
            scaffoldedTopics.add(new Topic("db-i1", "dbms", "intermediate", "Relational Algebra", "Select, project, join, set difference, and cartesian product.", 15, 4));
            scaffoldedTopics.add(new Topic("db-i2", "dbms", "intermediate", "Advanced SQL (Joins, Subqueries)", "INNER, LEFT, RIGHT, FULL OUTER joins, and practical subqueries.", 18, 5));
            scaffoldedTopics.add(new Topic("db-i3", "dbms", "intermediate", "Database Normalization", "1NF, 2NF, 3NF, BCNF, functional dependencies, and lossless decomposition.", 20, 6));
            scaffoldedTopics.add(new Topic("db-a1", "dbms", "advanced", "Transaction Processing", "ACID properties, states, commit, rollback, and Write-Ahead Logging (WAL).", 18, 7));
            scaffoldedTopics.add(new Topic("db-a2", "dbms", "advanced", "Concurrency Control", "Two-Phase Locking (2PL), MVCC, isolation levels, and phantom reads.", 20, 8));
            scaffoldedTopics.add(new Topic("db-a3", "dbms", "advanced", "Indexing (B/B+ Trees)", "B+ tree storage engine, clustered vs non-clustered, and index scans.", 22, 9));
        }
        if (subjectIds.contains("cn")) {
            scaffoldedTopics.add(new Topic("cn-b1", "cn", "beginner", "Introduction to Computer Networks", "Network types, packet switching, and physical topologies.", 10, 1));
            scaffoldedTopics.add(new Topic("cn-b2", "cn", "beginner", "Network Topologies and Hardware", "Hubs, switches, routers, and broadcast domains.", 12, 2));
            scaffoldedTopics.add(new Topic("cn-b3", "cn", "beginner", "OSI and TCP/IP Models", "7-layer OSI stack vs 4-layer TCP/IP protocol suite.", 15, 3));
            scaffoldedTopics.add(new Topic("cn-i1", "cn", "intermediate", "Data Link Layer (Framing, CRC)", "Framing delimiters, error detection, CRC polynomial division.", 15, 4));
            scaffoldedTopics.add(new Topic("cn-i2", "cn", "intermediate", "MAC Protocols (CSMA/CD)", "Ethernet collision detection and binary exponential backoff.", 15, 5));
            scaffoldedTopics.add(new Topic("cn-i3", "cn", "intermediate", "Network Layer and IP Addressing", "IPv4 header, CIDR notation, subnet masks, and NAT.", 18, 6));
            scaffoldedTopics.add(new Topic("cn-a1", "cn", "advanced", "Routing Algorithms", "Dijkstra Link-State (OSPF) vs Bellman-Ford Distance Vector (RIP).", 20, 7));
            scaffoldedTopics.add(new Topic("cn-a2", "cn", "advanced", "Transport Layer (TCP, UDP)", "3-way handshake, 4-way teardown, sliding window, and AIMD congestion control.", 22, 8));
            scaffoldedTopics.add(new Topic("cn-a3", "cn", "advanced", "Application Layer (DNS, HTTP/HTTPS)", "DNS recursive resolution, TLS handshake, and HTTP/2 multiplexing.", 18, 9));
        }
        if (subjectIds.contains("oops")) {
            scaffoldedTopics.add(new Topic("oop-b1", "oops", "beginner", "Introduction to OOP Concepts", "Procedural vs Object-Oriented programming paradigms.", 10, 1));
            scaffoldedTopics.add(new Topic("oop-b2", "oops", "beginner", "Classes and Objects", "Object instantiation, heap vs stack memory, static vs instance members.", 12, 2));
            scaffoldedTopics.add(new Topic("oop-b3", "oops", "beginner", "Constructors and Destructors", "Default, parameterized, copy constructors, and memory reclamation.", 12, 3));
            scaffoldedTopics.add(new Topic("oop-i1", "oops", "intermediate", "Encapsulation and Access Modifiers", "Data hiding, access control (private, protected, public), and invariants.", 15, 4));
            scaffoldedTopics.add(new Topic("oop-i2", "oops", "intermediate", "Inheritance Types and Hierarchy", "Single, multilevel, hierarchical, and the Diamond Problem.", 15, 5));
            scaffoldedTopics.add(new Topic("oop-i3", "oops", "intermediate", "Polymorphism (Overloading, Overriding)", "Compile-time vs Runtime polymorphism and vtable dispatch.", 18, 6));
            scaffoldedTopics.add(new Topic("oop-a1", "oops", "advanced", "Abstraction (Abstract Classes vs Interfaces)", "Identity vs contract, default methods, and multiple inheritance of type.", 18, 7));
            scaffoldedTopics.add(new Topic("oop-a2", "oops", "advanced", "Exception Handling", "Checked vs unchecked exceptions, call stack unwinding, and try-with-resources.", 15, 8));
            scaffoldedTopics.add(new Topic("oop-a3", "oops", "advanced", "SOLID Principles & Design Patterns", "SRP, OCP, LSP, ISP, DIP, Singleton, Factory, and Observer patterns.", 22, 9));
        }

        if (scaffoldedTopics.isEmpty()) return;

        String fallbackSourceId = resolveSourceId(null, validSourceIds);
        List<Topic> toSave = new ArrayList<>();
        for (Topic desired : scaffoldedTopics) {
            Topic topic = topicRepository.findById(desired.getId()).orElseGet(Topic::new);
            topic.setId(desired.getId());
            topic.setSubjectId(desired.getSubjectId());
            topic.setLevelTier(desired.getLevelTier());
            topic.setTitle(desired.getTitle());
            topic.setOverview(desired.getOverview());
            topic.setDurationMinutes(desired.getDurationMinutes());
            topic.setSortOrder(desired.getSortOrder());
            topic.setSourceId(fallbackSourceId);
            toSave.add(topic);
        }
        topicRepository.saveAll(toSave);
        log.info("Synced {} scaffolded syllabus topics for pending subjects {}.", toSave.size(), subjectIds);
    }

    private void upsertModulesFromJson(String subjectId, String jsonPath, Set<String> validSourceIds) {
        try {
            ClassPathResource resource = new ClassPathResource(jsonPath);
            if (!resource.exists()) {
                log.warn("Module JSON not found at classpath:{}", jsonPath);
                return;
            }
            try (InputStream is = resource.getInputStream()) {
                List<Map<String, Object>> rawModules = objectMapper.readValue(is, new TypeReference<>() {});
                List<Topic> toSave = new ArrayList<>();
                Set<String> activeIds = new LinkedHashSet<>();

                int order = 1;
                for (Map<String, Object> mod : rawModules) {
                    String id = asString(mod.get("id"));
                    if (id == null || id.isBlank()) continue;

                    String title = asString(mod.get("title"));
                    String overview = asString(mod.get("overview"));
                    String diagram = asString(mod.get("diagram"));
                    Object keyPointsObj = mod.get("keyPoints");
                    String keyPointsJson = keyPointsObj != null ? objectMapper.writeValueAsString(keyPointsObj) : "";
                    String levelTier = asString(mod.get("levelTier"));
                    if (levelTier == null || levelTier.isBlank()) {
                        int total = Math.max(1, rawModules.size());
                        int beginnerEnd = Math.max(1, total / 3);
                        int intermediateEnd = Math.max(beginnerEnd + 1, (total * 2) / 3);
                        levelTier = (order <= beginnerEnd) ? "beginner" : (order <= intermediateEnd ? "intermediate" : "advanced");
                    }
                    int duration = mod.get("durationMinutes") instanceof Number n ? n.intValue() : 15;
                    String sourceId = resolveSourceId(asString(mod.get("sourceId")), validSourceIds);

                    Topic topic = topicRepository.findById(id).orElseGet(Topic::new);
                    topic.setId(id);
                    topic.setSubjectId(subjectId);
                    topic.setLevelTier(levelTier);
                    topic.setTitle(title);
                    topic.setOverview(overview);
                    topic.setDiagram(diagram);
                    topic.setKeyPoints(keyPointsJson);
                    topic.setDurationMinutes(duration);
                    topic.setSortOrder(order);
                    topic.setSourceId(sourceId);

                    toSave.add(topic);
                    activeIds.add(id);
                    order++;
                }

                topicRepository.saveAll(toSave);

                List<Topic> staleTopics = topicRepository.findBySubjectIdOrderBySortOrderAsc(subjectId).stream()
                        .filter(t -> !activeIds.contains(t.getId()))
                        .collect(Collectors.toList());
                if (!staleTopics.isEmpty()) {
                    topicRepository.deleteAll(staleTopics);
                }

                log.info("Synced {} modular {} topics in PostgreSQL.", toSave.size(), subjectId.toUpperCase());
            }
        } catch (Exception e) {
            log.error("Failed to sync {} modules from {}: {}", subjectId, jsonPath, e.getMessage(), e);
        }
    }

    private void upsertQuestionsFromJson(String subjectId, String jsonPath, Set<String> validSourceIds) {
        try {
            ClassPathResource resource = new ClassPathResource(jsonPath);
            if (!resource.exists()) {
                log.warn("Questions JSON not found at classpath:{}", jsonPath);
                return;
            }
            try (InputStream is = resource.getInputStream()) {
                List<Map<String, Object>> rawQuestions = objectMapper.readValue(is, new TypeReference<>() {});
                List<Question> existingQuestions = questionRepository.findBySubjectId(subjectId);

                Map<String, Question> existingBySeedKey = new HashMap<>();
                List<Question> legacyUnkeyed = new ArrayList<>();
                for (Question q : existingQuestions) {
                    if (q.getSeedKey() != null && !q.getSeedKey().isBlank()) {
                        existingBySeedKey.put(q.getSeedKey(), q);
                    } else {
                        legacyUnkeyed.add(q);
                    }
                }

                if (!legacyUnkeyed.isEmpty()) {
                    questionRepository.deleteAll(legacyUnkeyed);
                    questionRepository.flush();
                    log.info("Removed {} legacy unkeyed {} questions before keyed upsert.", legacyUnkeyed.size(), subjectId.toUpperCase());
                }

                List<Question> toSave = new ArrayList<>();
                Set<String> activeSeedKeys = new LinkedHashSet<>();

                for (int i = 0; i < rawQuestions.size(); i++) {
                    Map<String, Object> map = rawQuestions.get(i);
                    String seedKey = asString(map.get("seedKey"));
                    if (seedKey == null || seedKey.isBlank()) {
                        Object rawId = map.get("id");
                        seedKey = rawId != null ? subjectId + "-q-" + rawId : subjectId + "-q-idx-" + (i + 1);
                    }

                    Question q = existingBySeedKey.getOrDefault(seedKey, new Question());
                    q.setSeedKey(seedKey);
                    q.setSubjectId(asString(map.get("subjectId")) != null ? asString(map.get("subjectId")) : subjectId);
                    q.setTopicId(asString(map.get("topicId")));
                    q.setTopic(asString(map.get("topic")));
                    q.setDifficulty(asString(map.get("difficulty")));
                    q.setQuestionText(asString(map.get("questionText")));
                    q.setOptionA(asString(map.get("optionA")));
                    q.setOptionB(asString(map.get("optionB")));
                    q.setOptionC(asString(map.get("optionC")));
                    q.setOptionD(asString(map.get("optionD")));
                    q.setCorrectIndex(((Number) map.get("correctIndex")).intValue());
                    q.setExplanation(asString(map.get("explanation")));
                    q.setSourceCitation(asString(map.get("sourceCitation")));
                    q.setSourceId(resolveSourceId(asString(map.get("sourceId")), validSourceIds));

                    toSave.add(q);
                    activeSeedKeys.add(seedKey);
                }

                List<Question> staleQuestions = existingBySeedKey.values().stream()
                        .filter(q -> !activeSeedKeys.contains(q.getSeedKey()))
                        .collect(Collectors.toList());
                if (!staleQuestions.isEmpty()) {
                    questionRepository.deleteAll(staleQuestions);
                }

                questionRepository.saveAll(toSave);
                log.info("Synced {} {} questions in PostgreSQL.", toSave.size(), subjectId.toUpperCase());
            }
        } catch (Exception e) {
            log.error("Failed to sync {} questions from {}: {}", subjectId, jsonPath, e.getMessage(), e);
        }
    }

    private void upsertKnowledgeChunks(Set<String> validSourceIds) {
        ClassPathResource chunksResource = new ClassPathResource("data/knowledge_chunks.json");
        if (chunksResource.exists()) {
            upsertKnowledgeChunksFromJson("data/knowledge_chunks.json", validSourceIds);
            return;
        }

        // Fallback sync from os_modules.json until granular knowledge_chunks.json is introduced
        try {
            ClassPathResource resource = new ClassPathResource("data/os_modules.json");
            try (InputStream is = resource.getInputStream()) {
                List<Map<String, Object>> rawModules = objectMapper.readValue(is, new TypeReference<>() {});
                List<KnowledgeChunk> toSave = new ArrayList<>();
                Set<String> activeIds = new LinkedHashSet<>();

                int order = 1;
                for (Map<String, Object> mod : rawModules) {
                    String id = asString(mod.get("id"));
                    if (id == null || id.isBlank()) continue;

                    String title = asString(mod.get("title"));
                    String overview = asString(mod.get("overview"));
                    Object keyPointsObj = mod.get("keyPoints");
                    String keyPointsStr = keyPointsObj != null ? objectMapper.writeValueAsString(keyPointsObj) : title;
                    String section = "OS Module " + order;
                    String sourceId = resolveSourceId(asString(mod.get("sourceId")), validSourceIds);

                    KnowledgeChunk chunk = knowledgeChunkRepository.findById(id).orElseGet(KnowledgeChunk::new);
                    chunk.setId(id);
                    chunk.setSubjectId("os");
                    chunk.setTopicId(id);
                    chunk.setTopic(title);
                    chunk.setSection(section);
                    chunk.setTitle(title);
                    chunk.setContent(overview);
                    chunk.setKeyConcepts(keyPointsStr);
                    chunk.setSourceId(sourceId);

                    toSave.add(chunk);
                    activeIds.add(id);
                    order++;
                }

                knowledgeChunkRepository.saveAll(toSave);

                List<KnowledgeChunk> staleChunks = knowledgeChunkRepository.findBySubjectId("os").stream()
                        .filter(c -> !activeIds.contains(c.getId()))
                        .collect(Collectors.toList());
                if (!staleChunks.isEmpty()) {
                    knowledgeChunkRepository.deleteAll(staleChunks);
                }

                log.info("Synced {} OS RAG knowledge chunks in PostgreSQL.", toSave.size());
            }
        } catch (Exception e) {
            log.error("Failed to sync knowledge chunks: {}", e.getMessage(), e);
        }
    }

    private void upsertKnowledgeChunksFromJson(String jsonPath, Set<String> validSourceIds) {
        try {
            ClassPathResource resource = new ClassPathResource(jsonPath);
            try (InputStream is = resource.getInputStream()) {
                List<Map<String, Object>> rawChunks = objectMapper.readValue(is, new TypeReference<>() {});
                List<KnowledgeChunk> toSave = new ArrayList<>();
                Set<String> activeIds = new LinkedHashSet<>();

                for (Map<String, Object> raw : rawChunks) {
                    String id = asString(raw.get("id"));
                    if (id == null || id.isBlank()) continue;

                    KnowledgeChunk chunk = knowledgeChunkRepository.findById(id).orElseGet(KnowledgeChunk::new);
                    chunk.setId(id);
                    chunk.setSubjectId(asString(raw.get("subjectId")));
                    chunk.setTopicId(asString(raw.get("topicId")));
                    chunk.setTopic(asString(raw.get("topic")));
                    chunk.setSection(asString(raw.get("section")));
                    chunk.setTitle(asString(raw.get("title")));
                    chunk.setContent(asString(raw.get("content")));

                    Object kc = raw.get("keyConcepts");
                    if (kc instanceof List<?>) {
                        chunk.setKeyConcepts(objectMapper.writeValueAsString(kc));
                    } else {
                        chunk.setKeyConcepts(asString(kc));
                    }
                    chunk.setSourceId(resolveSourceId(asString(raw.get("sourceId")), validSourceIds));

                    toSave.add(chunk);
                    activeIds.add(id);
                }

                knowledgeChunkRepository.saveAll(toSave);

                List<KnowledgeChunk> staleChunks = knowledgeChunkRepository.findAll().stream()
                        .filter(c -> !activeIds.contains(c.getId()))
                        .collect(Collectors.toList());
                if (!staleChunks.isEmpty()) {
                    knowledgeChunkRepository.deleteAll(staleChunks);
                }

                log.info("Synced {} granular RAG knowledge chunks from {}.", toSave.size(), jsonPath);
            }
        } catch (Exception e) {
            log.error("Failed to sync knowledge chunks from {}: {}", jsonPath, e.getMessage(), e);
        }
    }

    private String resolveSourceId(String candidateId, Set<String> validSourceIds) {
        if (candidateId != null && !candidateId.isBlank()) {
            if (validSourceIds.isEmpty() || validSourceIds.contains(candidateId)) {
                return candidateId;
            }
            log.warn("Unknown sourceId '{}' referenced in curriculum JSON; falling back to '{}'.",
                    candidateId, DEFAULT_CURATED_SOURCE_ID);
        }
        return validSourceIds.contains(DEFAULT_CURATED_SOURCE_ID) || validSourceIds.isEmpty()
                ? DEFAULT_CURATED_SOURCE_ID
                : validSourceIds.iterator().next();
    }

    private String asString(Object value) {
        return value != null ? value.toString() : null;
    }
}
