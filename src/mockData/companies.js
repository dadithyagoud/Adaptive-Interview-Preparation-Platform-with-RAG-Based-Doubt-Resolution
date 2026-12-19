export const companies = [
  {
    id: 'product',
    name: 'Product-Based (FAANG / Tier-1)',
    badge: 'Tier 1 Focus',
    examples: ['Google', 'Microsoft', 'Amazon', 'Uber', 'Atlassian'],
    description: 'Deep dive into Concurrency, Low-Level System Design, OS Internals, and SOLID OOP Architecture.',
    emphasis: { oops: 'High', os: 'High', dbms: 'Medium', cn: 'Low' },
    priorityTopicIds: [
      'os-mod-6', 'os-mod-7', 'os-mod-8', 'os-mod-9', 'os-mod-10', 'os-mod-11', 'os-mod-12', 'os-mod-14', 'os-mod-15',
      'dbms-mod-4', 'dbms-mod-7', 'dbms-mod-9', 'dbms-mod-10', 'dbms-mod-11', 'dbms-mod-12', 'dbms-mod-13', 'dbms-mod-14',
      'cn-mod-4', 'cn-mod-6', 'cn-mod-8', 'cn-mod-9', 'cn-mod-10', 'cn-mod-11', 'cn-mod-12', 'cn-mod-13',
      'oops-mod-4', 'oops-mod-5', 'oops-mod-6', 'oops-mod-9', 'oops-mod-10', 'oops-mod-11', 'oops-mod-12', 'oops-mod-14', 'oops-mod-15'
    ],
    targetRoleTips: 'Expect rigorous questions on multithreading race conditions, memory leaks, and scalable object-oriented design patterns.'
  },
  {
    id: 'service',
    name: 'Service-Based / Mass Recruiters',
    badge: 'Campus Drives',
    examples: ['TCS Digital/Ninja', 'Infosys DSE', 'Wipro', 'Cognizant', 'Accenture'],
    description: 'Focuses on foundational core CS fundamentals, SQL querying, basic OOP principles, and networking basics.',
    emphasis: { oops: 'Medium', dbms: 'Medium', os: 'Medium', cn: 'Medium' },
    priorityTopicIds: [
      'os-mod-1', 'os-mod-2', 'os-mod-3', 'os-mod-4', 'os-mod-5', 'os-mod-13', 'os-mod-17',
      'dbms-mod-1', 'dbms-mod-2', 'dbms-mod-3', 'dbms-mod-4', 'dbms-mod-7', 'dbms-mod-11',
      'cn-mod-1', 'cn-mod-2', 'cn-mod-3', 'cn-mod-4', 'cn-mod-7', 'cn-mod-10', 'cn-mod-11',
      'oops-mod-1', 'oops-mod-2', 'oops-mod-3', 'oops-mod-4', 'oops-mod-5', 'oops-mod-7'
    ],
    targetRoleTips: 'Focus on clear definitions, standard SQL queries (Joins, Aggregates), and fundamental OSI model layers.'
  },
  {
    id: 'data',
    name: 'Data & Backend / Fintech',
    badge: 'Data Heavy',
    examples: ['Snowflake', 'Oracle', 'Goldman Sachs', 'Morgan Stanley', 'Databricks'],
    description: 'Heavy emphasis on Database Normalization, Indexing internals (B+ Trees), Transactions (ACID, WAL), and Concurrency.',
    emphasis: { dbms: 'High', os: 'Medium', oops: 'Medium', cn: 'Low' },
    priorityTopicIds: [
      'os-mod-7', 'os-mod-8', 'os-mod-9', 'os-mod-11', 'os-mod-12', 'os-mod-14', 'os-mod-17', 'os-mod-18',
      'dbms-mod-4', 'dbms-mod-5', 'dbms-mod-7', 'dbms-mod-9', 'dbms-mod-10', 'dbms-mod-11', 'dbms-mod-12', 'dbms-mod-13', 'dbms-mod-14',
      'cn-mod-7', 'cn-mod-8', 'cn-mod-9', 'cn-mod-11', 'cn-mod-12', 'cn-mod-15',
      'oops-mod-7', 'oops-mod-8', 'oops-mod-9', 'oops-mod-10', 'oops-mod-13', 'oops-mod-14'
    ],
    targetRoleTips: 'Be prepared to write complex subqueries, design normalized schemas, and explain transaction isolation levels.'
  },
  {
    id: 'cloud',
    name: 'Networking, Cloud & DevOps',
    badge: 'Infra & Cloud',
    examples: ['Cisco', 'Arista', 'Cloudflare', 'AWS', 'Akamai'],
    description: 'Demands deep mastery of Computer Networks (TCP/IP stack, routing, DNS), Socket Programming, and OS System Calls.',
    emphasis: { cn: 'High', os: 'High', dbms: 'Low', oops: 'Low' },
    priorityTopicIds: [
      'os-mod-1', 'os-mod-2', 'os-mod-3', 'os-mod-4', 'os-mod-5', 'os-mod-19', 'os-mod-20',
      'dbms-mod-8', 'dbms-mod-9', 'dbms-mod-10', 'dbms-mod-11', 'dbms-mod-14', 'dbms-mod-15',
      'cn-mod-4', 'cn-mod-5', 'cn-mod-6', 'cn-mod-8', 'cn-mod-9', 'cn-mod-10', 'cn-mod-12', 'cn-mod-13', 'cn-mod-14',
      'oops-mod-6', 'oops-mod-7', 'oops-mod-9', 'oops-mod-11', 'oops-mod-12', 'oops-mod-13', 'oops-mod-15'
    ],
    targetRoleTips: 'Expect in-depth questions on the TCP 3-way handshake, socket states, packet routing algorithms, and OS kernel modes.'
  }
];
