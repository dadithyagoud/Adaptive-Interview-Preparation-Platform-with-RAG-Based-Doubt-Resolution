// Curated 15 Granular DBMS Modules for Job Preparation
export const dbmsModules = [
  {
    "id": "dbms-mod-1",
    "title": "DBMS Architecture & Relational Model",
    "levelTier": "beginner",
    "durationMinutes": 12,
    "sourceId": "silberschatz-dbsc-7e",
    "overview": "Core DBMS responsibilities, three-schema architecture (external, conceptual, internal), physical vs logical data independence, relational model terminology (relations, tuples, attributes, domains), and key constraints (superkey, candidate, primary, foreign, surrogate keys).",
    "diagram": "[External Views] -> [Conceptual / Logical Schema] -> [Internal / Physical Storage]\nPrimary Key (Unique + NOT NULL) <--- Foreign Key (Referential Integrity)",
    "keyPoints": [
      "Logical data independence lets you add columns or split tables in the conceptual schema without breaking application views; physical data independence lets you add indexes or change storage without rewriting SQL.",
      "A candidate key is a minimal superkey (no proper subset is unique); one candidate key is chosen as the primary key, while others remain alternate/unique keys.",
      "Foreign keys enforce referential integrity with configurable actions on parent update/delete (RESTRICT, CASCADE, SET NULL)."
    ]
  },
  {
    "id": "dbms-mod-2",
    "title": "ER Modeling & Relational Mapping",
    "levelTier": "beginner",
    "durationMinutes": 12,
    "sourceId": "silberschatz-dbsc-7e",
    "overview": "Conceptual modeling with Entity-Relationship (ER) diagrams: strong vs weak entities, simple/composite/multivalued/derived attributes, 1:1, 1:N, and M:N cardinalities, total vs partial participation, and systematic rules to map ER models to relational tables.",
    "diagram": "[Student] --(M)---<Enrolls>---(N)-- [Course]\n   Maps to: students(id), courses(id), enrollments(student_id, course_id, enrolled_at)",
    "keyPoints": [
      "An M:N relationship must be mapped to a separate junction/bridge table whose primary key combines both foreign keys (or uses a surrogate key plus a unique composite constraint).",
      "For a 1:N relationship, place the foreign key on the N-side table to avoid multivalued columns and null-heavy schemas.",
      "A weak entity has no independent primary key and combines the owner's primary key with its own partial key (discriminator) under total participation."
    ]
  },
  {
    "id": "dbms-mod-3",
    "title": "SQL Fundamentals & Aggregations",
    "levelTier": "beginner",
    "durationMinutes": 15,
    "sourceId": "sql-standard-iso-9075",
    "overview": "SQL sublanguages (DDL, DML, DCL, TCL), logical query execution order (FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT), aggregate functions, GROUP BY vs HAVING, and SQL three-valued NULL logic.",
    "diagram": "Logical Execution Order:\nFROM/JOIN -> WHERE (row filter) -> GROUP BY -> HAVING (group filter) -> SELECT -> ORDER BY -> LIMIT",
    "keyPoints": [
      "WHERE filters individual rows before grouping (cannot reference aggregates), whereas HAVING filters aggregated groups after GROUP BY.",
      "SQL uses three-valued logic (TRUE, FALSE, UNKNOWN): NULL = NULL evaluates to UNKNOWN, so you must test with IS NULL / IS NOT NULL and coalesce defaults with COALESCE().",
      "COUNT(*) counts all rows including NULLs, whereas COUNT(col) skips rows where col is NULL; DELETE logs row removals (rollbackable) while TRUNCATE deallocates pages minimally."
    ]
  },
  {
    "id": "dbms-mod-4",
    "title": "SQL Joins, Subqueries & Set Operations",
    "levelTier": "beginner",
    "durationMinutes": 15,
    "sourceId": "postgresql-docs",
    "overview": "Combining tables with INNER, LEFT/RIGHT, FULL OUTER, CROSS, and self-joins; ON vs WHERE placement in outer joins; correlated vs uncorrelated subqueries; EXISTS vs IN (and NOT IN with NULL traps); UNION vs UNION ALL.",
    "diagram": "INNER JOIN: A ∩ B | LEFT JOIN: All A + matched B (NULL if unmatched)\nNOT IN (1, NULL) -> always UNKNOWN/empty! Use NOT EXISTS or filter NULLs.",
    "keyPoints": [
      "Putting a filter on the right-hand table in the WHERE clause of a LEFT JOIN silently turns it into an INNER JOIN because unmatched NULL rows get discarded; put right-table conditions in the ON clause.",
      "NOT IN returns zero rows if the subquery yields even a single NULL, whereas NOT EXISTS safely checks row existence using two-valued boolean logic.",
      "UNION deduplicates rows (requiring an implicit sort or hash), whereas UNION ALL concatenates results directly and is significantly faster when duplicates are impossible or acceptable."
    ]
  },
  {
    "id": "dbms-mod-5",
    "title": "Window Functions, CTEs & Views",
    "levelTier": "beginner",
    "durationMinutes": 15,
    "sourceId": "postgresql-docs",
    "overview": "Analytical SQL with OVER (PARTITION BY ... ORDER BY ...): ROW_NUMBER(), RANK(), DENSE_RANK(), LAG(), LEAD(), running totals and frame clauses; Common Table Expressions (CTEs) and recursive CTEs; standard views vs materialized views.",
    "diagram": "Values: [100, 100, 90]\nROW_NUMBER: 1, 2, 3 | RANK: 1, 1, 3 | DENSE_RANK: 1, 1, 2",
    "keyPoints": [
      "Unlike GROUP BY, window functions preserve every individual row while computing aggregates or rankings across a PARTITION BY window.",
      "ROW_NUMBER() assigns unique sequential integers even on ties, RANK() leaves gaps after ties, and DENSE_RANK() assigns consecutive ranks without gaps.",
      "A standard view is a saved query evaluated on read, whereas a materialized view caches query results on disk and requires explicit refresh (ideal for expensive analytical dashboards)."
    ]
  },
  {
    "id": "dbms-mod-6",
    "title": "Relational Algebra & Query Execution",
    "levelTier": "intermediate",
    "durationMinutes": 14,
    "sourceId": "ramakrishnan-dbms-3e",
    "overview": "Relational algebra operators (Selection σ, Projection π, Join ⋈, Union ∪, Difference −, Division ÷), the SQL engine pipeline (Parser -> Rewriter -> Cost-Based Optimizer -> Executor), and physical join algorithms (Nested-Loop, Hash Join, Sort-Merge Join).",
    "diagram": "[SQL Text] -> [Parser/AST] -> [Catalog Binder] -> [Cost-Based Optimizer] -> [Execution Plan: Hash/Merge/NL Join]",
    "keyPoints": [
      "Relational algebra forms the mathematical foundation of SQL optimizers: pushing selections (σ) and projections (π) down below joins dramatically shrinks intermediate row counts.",
      "Hash Join builds an in-memory hash table on the smaller input for O(M + N) equi-joins; Sort-Merge Join shines when inputs are already sorted by index or range predicates are needed.",
      "Block Nested-Loop (or Index Nested-Loop) Join is chosen when one input is tiny or the inner table has a selective index on the join key."
    ]
  },
  {
    "id": "dbms-mod-7",
    "title": "Functional Dependencies & Normalization (1NF–BCNF)",
    "levelTier": "intermediate",
    "durationMinutes": 18,
    "sourceId": "silberschatz-dbsc-7e",
    "overview": "Insertion, update, and deletion anomalies; functional dependencies (X -> Y), attribute closure (X+), candidate key discovery, 1NF, 2NF, 3NF, and BCNF definitions, and lossless-join vs dependency-preserving decompositions.",
    "diagram": "1NF (Atomic values) -> 2NF (No partial dep) -> 3NF (No transitive dep) -> BCNF (Every LHS is superkey)",
    "keyPoints": [
      "2NF eliminates partial dependencies (a non-prime attribute depending on only part of a composite candidate key); 3NF eliminates transitive dependencies (non-key -> non-key).",
      "BCNF requires that for every non-trivial functional dependency X -> Y, X must be a superkey; every BCNF relation is in 3NF, though BCNF decomposition may occasionally sacrifice dependency preservation.",
      "A decomposition R1, R2 of R is lossless-join if (R1 ∩ R2) is a superkey of either R1 or R2, preventing spurious rows when re-joined."
    ]
  },
  {
    "id": "dbms-mod-8",
    "title": "Denormalization & Schema Design Trade-offs",
    "levelTier": "intermediate",
    "durationMinutes": 14,
    "sourceId": "kleppmann-ddia",
    "overview": "When to intentionally denormalize for read latency vs normalized OLTP schemas, OLAP star and snowflake schemas, single-table vs class-table inheritance, vertical/horizontal table splitting, and safe multi-tenant/soft-delete schema patterns.",
    "diagram": "Normalized (3NF/BCNF): Fast consistent writes, multi-table JOINs on read\nDenormalized: Fast single-row reads, higher write fanout & sync complexity",
    "keyPoints": [
      "Normalization optimizes write integrity and storage efficiency; controlled denormalization (precomputed counters, embedded summaries, materialized views) trades extra write maintenance for low-latency reads.",
      "Star schemas keep dimension tables denormalized around a central fact table to minimize joins in analytics, whereas snowflake schemas normalize dimensions to save space.",
      "In high-scale tables, partitioning keys (e.g., tenant_id or created_at) and avoiding wide rarely-used BLOBs in hot row pages keep buffer-pool cache density high."
    ]
  },
  {
    "id": "dbms-mod-9",
    "title": "Storage Engines & B/B+ Tree Indexing",
    "levelTier": "intermediate",
    "durationMinutes": 18,
    "sourceId": "mysql-innodb-docs",
    "overview": "Disk page layout and buffer pool caching, B-Tree vs B+ Tree structure and fanout, Clustered vs Non-Clustered (Secondary) indexes, double-lookup overhead, covering indexes (INCLUDE), and composite index leftmost prefix rules.",
    "diagram": "B+ Tree: [Internal Routing Keys] -> [Linked Leaf Pages: Key + Row/PK] <-> [Next Leaf]\nComposite Index (a, b, c) accelerates: (a), (a,b), (a,b,c) — NOT (b) alone",
    "keyPoints": [
      "B+ Trees store only routing keys in internal nodes (maximizing fanout and keeping tree height around 3–4 for millions of rows) and link all leaf nodes in a doubly-linked list for fast range scans.",
      "A table can have only one Clustered Index (InnoDB stores full rows inside the primary key B+ tree); secondary indexes store the indexed column plus the primary key, requiring a second PK lookup unless covered.",
      "A composite index on (col_a, col_b) follows the leftmost prefix rule: it serves queries filtering on col_a or (col_a, col_b), but cannot efficiently serve col_b alone."
    ]
  },
  {
    "id": "dbms-mod-10",
    "title": "Query Optimization & Execution Plans",
    "levelTier": "intermediate",
    "durationMinutes": 15,
    "sourceId": "postgresql-docs",
    "overview": "Reading EXPLAIN / EXPLAIN ANALYZE output, Sequential Scan vs Index Scan vs Index-Only Scan vs Bitmap Heap Scan, table statistics and cardinality estimation, SARGable predicates, and eliminating the N+1 query anti-pattern.",
    "diagram": "Non-SARGable: WHERE YEAR(created_at) = 2026  --> Full Seq Scan\nSARGable:     WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01' --> Index Scan",
    "keyPoints": [
      "Wrapping an indexed column in a function or expression (e.g., LOWER(email) or col + 1 = 10) breaks SARGability and prevents standard B+ tree index usage unless an expression index exists.",
      "When a query returns a large fraction of table rows (>10–20%), a Sequential Scan is often faster than random Index Scan I/O; Index-Only Scans skip the heap entirely when all requested columns are in the index.",
      "N+1 queries execute 1 parent query plus N per-row child queries; resolve them with JOINs, batched IN (...) queries, or eager loading."
    ]
  },
  {
    "id": "dbms-mod-11",
    "title": "Transactions, ACID & Write-Ahead Logging (WAL)",
    "levelTier": "advanced",
    "durationMinutes": 16,
    "sourceId": "ramakrishnan-dbms-3e",
    "overview": "Transaction lifecycle (Active, Partially Committed, Committed, Failed, Aborted), ACID semantics, why force-flushing random data pages on every commit is too slow, Write-Ahead Logging (WAL), checkpoints, and ARIES Steal/No-Force crash recovery (Analysis, Redo, Undo).",
    "diagram": "[Update Buffer Page] -> [Append Log Record] -> [fsync WAL on COMMIT] -> (Later) [Async Checkpoint Flush to Data Files]",
    "keyPoints": [
      "WAL guarantees Atomicity and Durability by appending sequential log records (with redo/undo info) and fsyncing the log before acknowledging a COMMIT, avoiding slow random data-page flushes on commit.",
      "Undo logs roll back uncommitted changes (Atomicity); Redo logs replay committed changes missing from data pages after a crash (Durability).",
      "ARIES uses a Steal/No-Force buffer policy: dirty pages can be evicted early (Steal, needing Undo) and committed pages need not be flushed immediately at commit (No-Force, needing Redo)."
    ]
  },
  {
    "id": "dbms-mod-12",
    "title": "Isolation Levels & Concurrency Anomalies",
    "levelTier": "advanced",
    "durationMinutes": 16,
    "sourceId": "kleppmann-ddia",
    "overview": "Concurrency phenomena (Dirty Read, Dirty Write, Non-Repeatable Read, Phantom Read, Lost Update, Write Skew) and how SQL isolation levels (Read Uncommitted, Read Committed, Repeatable Read, Snapshot Isolation, Serializable) trade throughput for correctness.",
    "diagram": "Read Uncommitted < Read Committed < Repeatable Read / Snapshot < Serializable\nAnomalies prevented progressively; Snapshot prevents phantoms but can allow Write Skew.",
    "keyPoints": [
      "Dirty Read reads uncommitted data from another transaction; Non-Repeatable Read sees different values when re-reading the same row; Phantom Read sees new rows matching a WHERE range on re-execution.",
      "Read Committed (PostgreSQL default) prevents dirty reads and dirty writes, while Repeatable Read gives a consistent transaction snapshot.",
      "Snapshot Isolation still permits Write Skew (two transactions read an overlapping condition and update disjoint rows, violating an invariant); true Serializable (SSI or 2PL) prevents all anomalies."
    ]
  },
  {
    "id": "dbms-mod-13",
    "title": "Concurrency Control: Locking (2PL) & MVCC",
    "levelTier": "advanced",
    "durationMinutes": 18,
    "sourceId": "postgresql-docs",
    "overview": "Shared (S) vs Exclusive (X) locks, Two-Phase Locking (Growing/Shrinking) and Strict 2PL, conflict serializability, deadlock detection (wait-for graph) and prevention, PostgreSQL MVCC (xmin/xmax, VACUUM) vs InnoDB gap/next-key locks, and optimistic vs pessimistic locking.",
    "diagram": "2PL: Readers block Writers & Writers block Readers\nMVCC: Readers never block Writers, and Writers never block Readers (versioned snapshots)",
    "keyPoints": [
      "Strict 2PL holds all exclusive locks until transaction COMMIT or ROLLBACK, guaranteeing conflict serializability and preventing cascading aborts.",
      "MVCC keeps multiple row versions (e.g., PostgreSQL xmin/xmax visibility) so readers inspect a consistent snapshot without blocking concurrent writers, requiring periodic VACUUM to reclaim dead tuples.",
      "Optimistic Concurrency Control (version column / CAS check at commit) excels under low contention, while Pessimistic Locking (SELECT ... FOR UPDATE) is safer when conflicts are frequent."
    ]
  },
  {
    "id": "dbms-mod-14",
    "title": "Replication, Sharding & Distributed Consistency",
    "levelTier": "advanced",
    "durationMinutes": 16,
    "sourceId": "kleppmann-ddia",
    "overview": "Single-leader vs multi-leader vs leaderless replication, sync vs async replication lag (read-your-writes consistency), range vs hash sharding and consistent hashing, hot-key mitigation, CAP/PACELC theorems, and Two-Phase Commit (2PC) vs Saga pattern.",
    "diagram": "[Client] -> [Primary/Leader DB] --(WAL Stream)--> [Read Replicas]\nSharding: Hash(shard_key) % Ring -> Partition 0..N (Consistent Hashing minimizes key movement)",
    "keyPoints": [
      "Read replicas scale read throughput horizontally, but asynchronous replication causes replication lag (mitigated by reading critical post-write data from the leader).",
      "Range sharding supports efficient range queries on the shard key but risks hot spots (e.g., monotonically increasing timestamps); hash sharding distributes writes evenly via consistent hashing.",
      "CAP states that during a network partition (P), a distributed store must choose Consistency (CP) or Availability (AP); Sagas replace blocking 2PC across microservices with compensating transactions."
    ]
  },
  {
    "id": "dbms-mod-15",
    "title": "NoSQL, Caching & Polyglot Persistence",
    "levelTier": "advanced",
    "durationMinutes": 14,
    "sourceId": "kleppmann-ddia",
    "overview": "SQL vs NoSQL selection criteria, Document (MongoDB), Key-Value (Redis), Wide-Column (Cassandra), and Graph (Neo4j) models; B+ Tree vs LSM-Tree (MemTable + SSTable + Compaction) write/read amplification trade-offs; Cache-Aside and Write-Through patterns.",
    "diagram": "LSM-Tree Write: [Append WAL] -> [In-Memory MemTable] -> [Immutable SSTables] -> [Background Compaction]\nHigh sequential write throughput vs higher read/compaction cost",
    "keyPoints": [
      "Choose relational SQL for strong ACID invariants, ad-hoc joins, and structured schemas; choose NoSQL when horizontal write scaling, flexible documents, ultra-low-latency key-value caching, or deep graph traversals dominate.",
      "LSM-trees turn random writes into sequential appends via MemTables and SSTables (fast writes, used by Cassandra/RocksDB), whereas B+ trees update pages in place (predictable point/range reads).",
      "In Cache-Aside, the app checks Redis first, falls back to DB on cache miss, and populates the cache—always set TTLs and invalidate/update carefully to prevent stale reads."
    ]
  }
];
