import { osModules } from './osCurriculum';
import { dbmsModules } from './dbmsCurriculum';
import { cnModules } from './cnCurriculum';
import { oopsModules } from './oopsCurriculum';
import { subjects } from './subjects';

// Subjects are unlocked incrementally as their curated modules, questions, sources, and RAG chunks land.
export const LIVE_SUBJECT_IDS = ['os', 'dbms', 'cn', 'oops'];

export const SUBJECT_CURRICULUMS = {
  os: osModules,
  dbms: dbmsModules,
  cn: cnModules,
  oops: oopsModules
};

const TRACK_DEFINITIONS = {
  os: [
    { key: 'track-1', tabLabel: '1. Architecture (1-6)', tier: 'Architecture & Processes', badge: 'Modules 01 - 06', startOrder: 1, endOrder: 6 },
    { key: 'track-2', tabLabel: '2. Scheduling (7-13)', tier: 'Scheduling & Concurrency', badge: 'Modules 07 - 13', startOrder: 7, endOrder: 13 },
    { key: 'track-3', tabLabel: '3. Memory (14-20)', tier: 'Memory & Storage Systems', badge: 'Modules 14 - 20', startOrder: 14, endOrder: 20 }
  ],
  dbms: [
    { key: 'track-1', tabLabel: '1. Design & SQL (1-5)', tier: 'Relational Design & SQL', badge: 'Modules 01 - 05', startOrder: 1, endOrder: 5 },
    { key: 'track-2', tabLabel: '2. Indexing & Plans (6-10)', tier: 'Normalization & Storage', badge: 'Modules 06 - 10', startOrder: 6, endOrder: 10 },
    { key: 'track-3', tabLabel: '3. Transactions (11-15)', tier: 'Transactions & Scale', badge: 'Modules 11 - 15', startOrder: 11, endOrder: 15 }
  ],
  cn: [
    { key: 'track-1', tabLabel: '1. Models & LAN (1-5)', tier: 'Models & Data Link', badge: 'Modules 01 - 05', startOrder: 1, endOrder: 5 },
    { key: 'track-2', tabLabel: '2. IP & Routing (6-10)', tier: 'Network Layer & Routing', badge: 'Modules 06 - 10', startOrder: 6, endOrder: 10 },
    { key: 'track-3', tabLabel: '3. TCP & Web (11-15)', tier: 'Transport, Web & Security', badge: 'Modules 11 - 15', startOrder: 11, endOrder: 15 }
  ],
  oops: [
    { key: 'track-1', tabLabel: '1. Core & Memory (1-5)', tier: 'Objects & Encapsulation', badge: 'Modules 01 - 05', startOrder: 1, endOrder: 5 },
    { key: 'track-2', tabLabel: '2. Polymorphism (6-10)', tier: 'Inheritance & Contracts', badge: 'Modules 06 - 10', startOrder: 6, endOrder: 10 },
    { key: 'track-3', tabLabel: '3. SOLID & LLD (11-15)', tier: 'SOLID & Design Patterns', badge: 'Modules 11 - 15', startOrder: 11, endOrder: 15 }
  ]
};

const CLUSTER_DEFINITIONS = {
  os: [
    {
      id: 'os-arch',
      title: 'System Architecture & Processes',
      subtitle: 'Dual-mode execution, syscalls, process lifecycle, PCBs, and threading models',
      moduleIds: ['os-mod-1', 'os-mod-2', 'os-mod-3', 'os-mod-4', 'os-mod-5']
    },
    {
      id: 'os-cpu-sync',
      title: 'CPU Scheduling & Concurrency',
      subtitle: 'Preemptive scheduling, critical section, mutex, semaphores, and classic sync',
      moduleIds: ['os-mod-6', 'os-mod-7', 'os-mod-8', 'os-mod-9', 'os-mod-10']
    },
    {
      id: 'os-mem-deadlock',
      title: 'Deadlocks & Virtual Memory',
      subtitle: "Deadlock prevention, Banker's algorithm, paging hardware, TLB, and page replacement",
      moduleIds: ['os-mod-11', 'os-mod-12', 'os-mod-13', 'os-mod-14', 'os-mod-15']
    },
    {
      id: 'os-storage-adv',
      title: 'Storage & Advanced Systems',
      subtitle: 'Thrashing, working set model, inode directory structures, disk scheduling, and security',
      moduleIds: ['os-mod-16', 'os-mod-17', 'os-mod-18', 'os-mod-19', 'os-mod-20']
    }
  ],
  dbms: [
    {
      id: 'dbms-sql-design',
      title: 'Relational Design & Core SQL',
      subtitle: 'Relational keys, ER mapping, aggregations, joins, subqueries, and window functions',
      moduleIds: ['dbms-mod-1', 'dbms-mod-2', 'dbms-mod-3', 'dbms-mod-4', 'dbms-mod-5']
    },
    {
      id: 'dbms-norm-index',
      title: 'Normalization, Storage & Indexing',
      subtitle: 'Relational algebra, 1NF–BCNF, denormalization, B+ trees, and EXPLAIN plans',
      moduleIds: ['dbms-mod-6', 'dbms-mod-7', 'dbms-mod-8', 'dbms-mod-9', 'dbms-mod-10']
    },
    {
      id: 'dbms-tx-scale',
      title: 'Transactions, Concurrency & Scale',
      subtitle: 'ACID/WAL recovery, isolation anomalies, 2PL/MVCC, sharding, and NoSQL/caching',
      moduleIds: ['dbms-mod-11', 'dbms-mod-12', 'dbms-mod-13', 'dbms-mod-14', 'dbms-mod-15']
    }
  ],
  cn: [
    {
      id: 'cn-models-lan',
      title: 'Models, Data Link & LAN',
      subtitle: 'Packet switching, OSI/TCP-IP, framing, CRC, Ethernet/ARP, and NAT/sockets',
      moduleIds: ['cn-mod-1', 'cn-mod-2', 'cn-mod-3', 'cn-mod-4', 'cn-mod-5']
    },
    {
      id: 'cn-ip-routing',
      title: 'IP Addressing, Routing & DNS',
      subtitle: 'CIDR subnetting, MTU/ICMP, OSPF vs RIP, BGP/Anycast, and DNS resolution',
      moduleIds: ['cn-mod-6', 'cn-mod-7', 'cn-mod-8', 'cn-mod-9', 'cn-mod-10']
    },
    {
      id: 'cn-transport-sec',
      title: 'Transport, Web & Security',
      subtitle: 'UDP/QUIC, TCP handshake & congestion control, HTTP/1-3/gRPC, and TLS/PKI',
      moduleIds: ['cn-mod-11', 'cn-mod-12', 'cn-mod-13', 'cn-mod-14', 'cn-mod-15']
    }
  ],
  oops: [
    {
      id: 'oops-foundations',
      title: 'Pillars, Memory & Object Relationships',
      subtitle: '4 pillars, Stack vs Heap, RAII/copies, immutability, and Composition vs Inheritance',
      moduleIds: ['oops-mod-1', 'oops-mod-2', 'oops-mod-3', 'oops-mod-4', 'oops-mod-5']
    },
    {
      id: 'oops-polymorphism-safety',
      title: 'Polymorphism, Contracts & Safety',
      subtitle: 'Diamond problem, vtables, abstract classes vs interfaces, Generics/PECS, and Exceptions',
      moduleIds: ['oops-mod-6', 'oops-mod-7', 'oops-mod-8', 'oops-mod-9', 'oops-mod-10']
    },
    {
      id: 'oops-solid-patterns-lld',
      title: 'SOLID, Design Patterns & LLD',
      subtitle: 'SOLID architecture, Creational/Structural/Behavioral patterns, and thread-safe LLD',
      moduleIds: ['oops-mod-11', 'oops-mod-12', 'oops-mod-13', 'oops-mod-14', 'oops-mod-15']
    }
  ]
};

export const COMPANY_BENCHMARK_FOCUS = {
  os: {
    product: 'Concurrency, Synchronization, Deadlocks & Virtual Memory',
    service: 'OS Fundamentals, System Calls, Processes & Threads',
    data: 'Locking, Mutex/Semaphores, Disk I/O & Memory Consistency',
    fintech: 'Locking, Mutex/Semaphores, Disk I/O & Memory Consistency',
    cloud: 'System Calls, Dual-Mode Execution, Sockets & IPC',
    startup: 'System Calls, Process Isolation, Threads & IPC'
  },
  dbms: {
    product: 'Joins, B+ Tree Indexing, Transaction Isolation & Sharding',
    service: 'SQL Queries, Keys, Normalization & ACID Basics',
    data: 'Query Plans, B+ Trees, 2PL/MVCC Isolation & WAL Recovery',
    fintech: 'Query Plans, B+ Trees, 2PL/MVCC Isolation & WAL Recovery',
    cloud: 'Indexing, Replication, Sharding & Distributed Consistency',
    startup: 'SQL Joins, Schema Design, Indexing & Transactions'
  },
  cn: {
    product: 'Subnetting, TCP Handshake, Congestion Control, DNS & HTTP/TLS',
    service: 'OSI/TCP-IP Layers, IP Addressing, DNS & HTTP Basics',
    data: 'TCP Reliability, Flow Control, TLS & Low-Latency Transport',
    fintech: 'TCP Reliability, Flow Control, TLS & Low-Latency Transport',
    cloud: 'Routing (OSPF/BGP), NAT, Load Balancing, TLS & Reverse Proxies',
    startup: 'HTTP/2, REST/gRPC, DNS, TLS & Load Balancing'
  },
  oops: {
    product: 'Runtime Polymorphism, SOLID Principles, Design Patterns & Clean LLD',
    service: 'Classes, Objects, Encapsulation, Inheritance & Overriding',
    data: 'Immutability, Generics, Exceptions & Thread-Safe Design Patterns',
    fintech: 'Immutability, Generics, Exceptions & Thread-Safe Design Patterns',
    cloud: 'Interfaces, Dependency Inversion, Factory/Strategy & Modular Design',
    startup: 'SOLID Principles, Composition vs Inheritance & Practical Patterns'
  }
};

export function isSubjectLive(subjectId) {
  return LIVE_SUBJECT_IDS.includes((subjectId || '').toLowerCase());
}

export function getLiveSubjects() {
  return subjects.filter(s => isSubjectLive(s.id));
}

export function getSubjectById(subjectId) {
  const normalized = (subjectId || 'os').toLowerCase();
  return subjects.find(s => s.id === normalized) || subjects[0];
}

export function getSubjectModules(subjectId) {
  const normalized = (subjectId || 'os').toLowerCase();
  return SUBJECT_CURRICULUMS[normalized] || [];
}

export function getAllCurriculumModules() {
  return Object.entries(SUBJECT_CURRICULUMS).flatMap(([subjectId, mods]) =>
    mods.map(m => ({ ...m, subjectId }))
  );
}

export function getAllLiveModules() {
  return LIVE_SUBJECT_IDS.flatMap(subjectId =>
    (SUBJECT_CURRICULUMS[subjectId] || []).map(m => ({ ...m, subjectId }))
  );
}

export function getSubjectModuleCount(subjectId) {
  return getSubjectModules(subjectId).length;
}

export function getSubjectQuestionCount(subjectId) {
  return getSubjectModuleCount(subjectId) * 16;
}

export function getTotalLiveModulesCount() {
  return LIVE_SUBJECT_IDS.reduce((sum, sid) => sum + getSubjectModuleCount(sid), 0);
}

export function getTotalLiveQuestionsCount() {
  return LIVE_SUBJECT_IDS.reduce((sum, sid) => sum + getSubjectQuestionCount(sid), 0);
}

export function inferSubjectFromTopicId(topicId) {
  if (!topicId) return 'os';
  const lower = topicId.toLowerCase();
  if (lower.startsWith('dbms-') || lower.startsWith('db-')) return 'dbms';
  if (lower.startsWith('cn-')) return 'cn';
  if (lower.startsWith('oops-') || lower.startsWith('oop-')) return 'oops';
  return 'os';
}

export function findModuleById(topicId) {
  if (!topicId) return null;
  for (const [subjectId, mods] of Object.entries(SUBJECT_CURRICULUMS)) {
    const found = mods.find(m => m.id === topicId);
    if (found) {
      return {
        module: found,
        subjectId,
        subject: getSubjectById(subjectId)
      };
    }
  }
  return null;
}

export function getSubjectTracks(subjectId, customModules = null) {
  const normalized = (subjectId || 'os').toLowerCase();
  const modules = customModules && customModules.length > 0 ? customModules : getSubjectModules(normalized);
  const defs = TRACK_DEFINITIONS[normalized];

  if (defs) {
    return defs.map(def => ({
      ...def,
      modules: modules.filter((m, idx) => {
        const order = m.sortOrder || idx + 1;
        return order >= def.startOrder && order <= def.endOrder;
      })
    }));
  }

  const total = modules.length;
  const split1 = Math.max(1, Math.ceil(total / 3));
  const split2 = Math.max(split1 + 1, Math.ceil((total * 2) / 3));
  return [
    { key: 'track-1', tabLabel: `1. Foundations (1-${split1})`, tier: 'Foundations', badge: `Modules 01 - ${split1}`, startOrder: 1, endOrder: split1, modules: modules.slice(0, split1) },
    { key: 'track-2', tabLabel: `2. Core (${split1 + 1}-${split2})`, tier: 'Core Mechanisms', badge: `Modules ${split1 + 1} - ${split2}`, startOrder: split1 + 1, endOrder: split2, modules: modules.slice(split1, split2) },
    { key: 'track-3', tabLabel: `3. Advanced (${split2 + 1}-${total})`, tier: 'Advanced Systems', badge: `Modules ${split2 + 1} - ${total}`, startOrder: split2 + 1, endOrder: total, modules: modules.slice(split2) }
  ];
}

export function getSubjectClusters(subjectId) {
  const normalized = (subjectId || 'os').toLowerCase();
  if (CLUSTER_DEFINITIONS[normalized]) {
    return CLUSTER_DEFINITIONS[normalized];
  }
  const modules = getSubjectModules(normalized);
  if (modules.length === 0) return [];
  const tracks = getSubjectTracks(normalized, modules);
  return tracks.map(t => ({
    id: `${normalized}-${t.key}`,
    title: t.tier,
    subtitle: t.badge,
    moduleIds: t.modules.map(m => m.id)
  }));
}

export function getCompanyFocusForSubject(subjectId, companyType) {
  const subj = (subjectId || 'os').toLowerCase();
  const comp = (companyType || 'product').toLowerCase();
  return COMPANY_BENCHMARK_FOCUS[subj]?.[comp]
    || COMPANY_BENCHMARK_FOCUS[subj]?.product
    || 'Core concepts, trade-offs, and practical interview scenarios';
}

export function formatModuleBadge(topicId) {
  if (!topicId) return 'MOD';
  const match = topicId.match(/^(os|dbms|cn|oops)-mod-(\d+)$/i);
  if (match) {
    return `${match[1].toUpperCase()} Module ${match[2]}`;
  }
  return topicId.toUpperCase();
}
