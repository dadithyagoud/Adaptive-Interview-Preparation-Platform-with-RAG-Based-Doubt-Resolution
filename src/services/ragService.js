import { knowledgeBase } from '../data/knowledgeBase.js';
import { getAllLiveModules, getSubjectModules, isSubjectLive } from '../mockData/curriculumRegistry.js';

const STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'as', 'at',
  'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can', 'could',
  'did', 'do', 'does', 'doing', 'done', 'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had', 'has',
  'have', 'having', 'he', 'her', 'here', 'hers', 'him', 'his', 'how', 'i', 'if', 'in', 'into', 'is', 'it',
  'its', 'know', 'left', 'many', 'me', 'more', 'most', 'much', 'my', 'need', 'no', 'nor', 'not', 'of', 'off', 'on', 'once', 'only', 'or', 'other',
  'our', 'out', 'over', 'own', 'remaining', 'same', 'she', 'should', 'so', 'some', 'subject', 'subjects', 'such', 'than', 'that', 'the', 'their',
  'them', 'then', 'there', 'these', 'they', 'this', 'those', 'through', 'to', 'too', 'topic', 'topics', 'under', 'until', 'up',
  'very', 'want', 'was', 'we', 'were', 'what', 'whats', 'when', 'where', 'which', 'while', 'who', 'why', 'with',
  'would', 'you', 'your', 'explain', 'tell', 'difference', 'between', 'vs', 'versus', 'mod', 'module',
  'modules', 'os', 'system', 'systems', 'operating', 'diagnosed', 'weak', 'areas', 'area', 'strategy',
  'revision', 'foundational', 'conceptual', 'principles', 'practice', 'outline', 'key', 'clear', 'step',
  'give', 'breakdown', 'work', 'works', 'mean', 'means', 'simple', 'analogy', 'real', 'world', 'trade',
  'offs', 'common', 'interview', 'missed', 'question', 'questions', 'correct', 'technical', 'answer',
  'mechanism', 'alternatives', 'fail', 'concrete', 'please', 'provide', 'define', 'definition', 'sources',
  'source', 'cite', 'citation', 'citations', 'reference', 'references', 'rag', 'using', 'use'
]);

const GREETING_REGEX = /^(?:hi+|hey+|hello+|hola|yo|sup|good\s+(?:morning|afternoon|evening)|how\s+are\s+you|who\s+are\s+you|help)[!?.\s]*$/i;
const THANKS_REGEX = /^(?:thanks|thank\s+you|thx|ty|ok|okay|cool|got\s+it|nice|bye|goodbye)[!?.\s]*$/i;
const NON_CS_REGEX = /\b(recipe|cook|cooking|food|restaurant|movie|actor|cricket|football|weather|horoscope|celebrity|song|sing|dance|astrology)\b/i;
const MENTOR_REGEX = /\b(what should i (?:study|revise|learn|focus)|what to (?:study|revise|learn)|next module|am i ready|readiness|my progress|how (?:am i doing|much have i|many (?:modules|topics))|which (?:modules|topics)|what (?:did|have) i (?:finish|complete|completed|cover|covered)|completed (?:modules|topics)|modules (?:did i |have i )?(?:complete|completed|finish|finished|left|remaining)|study plan|my score|my target|recommend)\b/i;

const COMPANY_PRIORITY_TOPICS = {
  service: [
    'os-mod-1', 'os-mod-2', 'os-mod-3', 'os-mod-4', 'os-mod-5', 'os-mod-13', 'os-mod-17',
    'dbms-mod-1', 'dbms-mod-2', 'dbms-mod-3', 'dbms-mod-4', 'dbms-mod-7', 'dbms-mod-11',
    'cn-mod-1', 'cn-mod-2', 'cn-mod-3', 'cn-mod-4', 'cn-mod-7', 'cn-mod-10', 'cn-mod-11',
    'oops-mod-1', 'oops-mod-2', 'oops-mod-3', 'oops-mod-4', 'oops-mod-5', 'oops-mod-7'
  ],
  fintech: [
    'os-mod-7', 'os-mod-8', 'os-mod-9', 'os-mod-11', 'os-mod-12', 'os-mod-14', 'os-mod-17', 'os-mod-18',
    'dbms-mod-4', 'dbms-mod-5', 'dbms-mod-7', 'dbms-mod-9', 'dbms-mod-10', 'dbms-mod-11', 'dbms-mod-12', 'dbms-mod-13', 'dbms-mod-14',
    'cn-mod-7', 'cn-mod-8', 'cn-mod-9', 'cn-mod-11', 'cn-mod-12', 'cn-mod-15',
    'oops-mod-7', 'oops-mod-8', 'oops-mod-9', 'oops-mod-10', 'oops-mod-13', 'oops-mod-14'
  ],
  data: [
    'os-mod-7', 'os-mod-8', 'os-mod-9', 'os-mod-11', 'os-mod-12', 'os-mod-14', 'os-mod-17', 'os-mod-18',
    'dbms-mod-4', 'dbms-mod-5', 'dbms-mod-7', 'dbms-mod-9', 'dbms-mod-10', 'dbms-mod-11', 'dbms-mod-12', 'dbms-mod-13', 'dbms-mod-14',
    'cn-mod-7', 'cn-mod-8', 'cn-mod-9', 'cn-mod-11', 'cn-mod-12', 'cn-mod-15',
    'oops-mod-7', 'oops-mod-8', 'oops-mod-9', 'oops-mod-10', 'oops-mod-13', 'oops-mod-14'
  ],
  cloud: [
    'os-mod-1', 'os-mod-2', 'os-mod-3', 'os-mod-4', 'os-mod-5', 'os-mod-19', 'os-mod-20',
    'dbms-mod-8', 'dbms-mod-9', 'dbms-mod-10', 'dbms-mod-11', 'dbms-mod-14', 'dbms-mod-15',
    'cn-mod-4', 'cn-mod-5', 'cn-mod-6', 'cn-mod-8', 'cn-mod-9', 'cn-mod-10', 'cn-mod-12', 'cn-mod-13', 'cn-mod-14',
    'oops-mod-6', 'oops-mod-7', 'oops-mod-9', 'oops-mod-11', 'oops-mod-12', 'oops-mod-13', 'oops-mod-15'
  ],
  startup: [
    'os-mod-1', 'os-mod-2', 'os-mod-3', 'os-mod-4', 'os-mod-5', 'os-mod-19', 'os-mod-20',
    'dbms-mod-4', 'dbms-mod-8', 'dbms-mod-9', 'dbms-mod-11', 'dbms-mod-12', 'dbms-mod-14',
    'cn-mod-4', 'cn-mod-7', 'cn-mod-8', 'cn-mod-10', 'cn-mod-11', 'cn-mod-12', 'cn-mod-13',
    'oops-mod-4', 'oops-mod-6', 'oops-mod-9', 'oops-mod-10', 'oops-mod-11', 'oops-mod-14', 'oops-mod-15'
  ],
  product: [
    'os-mod-6', 'os-mod-7', 'os-mod-8', 'os-mod-9', 'os-mod-10', 'os-mod-11', 'os-mod-12', 'os-mod-14', 'os-mod-15',
    'dbms-mod-4', 'dbms-mod-7', 'dbms-mod-9', 'dbms-mod-10', 'dbms-mod-11', 'dbms-mod-12', 'dbms-mod-13', 'dbms-mod-14',
    'cn-mod-4', 'cn-mod-6', 'cn-mod-8', 'cn-mod-9', 'cn-mod-10', 'cn-mod-11', 'cn-mod-12', 'cn-mod-13',
    'oops-mod-4', 'oops-mod-5', 'oops-mod-6', 'oops-mod-9', 'oops-mod-10', 'oops-mod-11', 'oops-mod-12', 'oops-mod-14', 'oops-mod-15'
  ]
};

const COMPANY_CUTOFFS = {
  service: 60,
  cloud: 75,
  startup: 75,
  fintech: 80,
  data: 80,
  product: 85
};

const COMPANY_LABELS = {
  service: 'IT Services / Campus',
  cloud: 'Cloud & Infrastructure',
  startup: 'High-Growth Startup',
  fintech: 'FinTech & Data Systems',
  data: 'FinTech & Data Systems',
  product: 'Product-Based (FAANG / Tier-1)'
};

function tokenize(text) {
  if (!text) return [];
  return text
    .toLowerCase()
    .replace(/[^a-z0-9_+\s-]/g, ' ')
    .split(/\s+/)
    .filter(token => token.length > 1 && !STOP_WORDS.has(token));
}

function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

function tokenMatches(a, b) {
  if (a === b) return true;
  const minLen = Math.min(a.length, b.length);
  const maxLen = Math.max(a.length, b.length);
  // Require >= 6 chars for fuzzy typo tolerance so short CS acronyms/terms (oops, acid, join, fork, lock)
  // never falsely match unrelated words like "loops", "said", "coin", or "work".
  if (minLen < 6 || Math.abs(a.length - b.length) > 2) return false;
  return editDistance(a, b) <= (maxLen >= 8 ? 2 : 1);
}

function detectBroadSubjectTopicId(queryLower) {
  const stripped = (queryLower || '')
    .replace(/['’]/g, '')
    .replace(/^(?:what is|whats|what are|explain|define|tell me about|describe)\s+/, '')
    .replace(/\b(?:with sources|with rag|use rag|in detail|deep dive|walkthrough|sources?)\b/g, '')
    .replace(/[?!.,\s]+$/, '')
    .trim();
  const map = {
    os: 'os-mod-1',
    'operating system': 'os-mod-1',
    'operating systems': 'os-mod-1',
    dbms: 'dbms-mod-1',
    'database management system': 'dbms-mod-1',
    'database management systems': 'dbms-mod-1',
    databases: 'dbms-mod-1',
    cn: 'cn-mod-1',
    'computer network': 'cn-mod-1',
    'computer networks': 'cn-mod-1',
    networking: 'cn-mod-1',
    oop: 'oops-mod-1',
    oops: 'oops-mod-1',
    'object oriented programming': 'oops-mod-1',
    'object-oriented programming': 'oops-mod-1'
  };
  return map[stripped] || null;
}

function detectExplicitSubjectInQuery(queryLower, subjectFilter = 'all') {
  if (subjectFilter && subjectFilter !== 'all') return subjectFilter;
  if (/\b(dbms|database|databases)\b/.test(queryLower)) return 'dbms';
  if (/\b(cn|computer networks?|networking)\b/.test(queryLower)) return 'cn';
  if (/\b(oops?|object[-\s]oriented)\b/.test(queryLower)) return 'oops';
  if (/\b(os|operating systems?)\b/.test(queryLower)) return 'os';
  return subjectFilter;
}

function wantsRagOrDeepMode(queryLower) {
  return queryLower.includes('source') || queryLower.includes('cite') || queryLower.includes('citation')
    || queryLower.includes('reference') || queryLower.includes('use rag') || queryLower.includes('with rag')
    || queryLower.includes('walkthrough') || queryLower.includes('deep dive') || queryLower.includes('in detail')
    || queryLower.includes('detailed') || queryLower.includes('trade-off') || queryLower.includes('trade off')
    || queryLower.includes('interview questions') || queryLower.includes('pitfall')
    || queryLower.includes('revision strategy') || queryLower.includes('diagnosed weak')
    || queryLower.includes('weak areas') || queryLower.includes('weak in these modules')
    || queryLower.includes('missed this interview question');
}

function extractExplicitTopicIds(text, subjectFilter = 'all') {
  const ids = new Set();
  for (const m of text.matchAll(/\b((?:(?:os|dbms|cn|oops)-mod-|db-[bia]|cn-[bia]|oop-[bia])\d+)\b/gi)) {
    ids.add(m[1].toLowerCase());
  }
  const defaultPrefix = subjectFilter && subjectFilter !== 'all' ? subjectFilter.toLowerCase() : 'os';
  for (const m of text.matchAll(/\b(?:(os|dbms|cn|oops)[-_]?mod[-_]?|mod[-_]?|module\s+)(\d+)\b/gi)) {
    const prefix = m[1] ? m[1].toLowerCase() : defaultPrefix;
    const num = parseInt(m[2], 10);
    if (num >= 1 && num <= 20) ids.add(`${prefix}-mod-${num}`);
  }
  return Array.from(ids);
}

export function retrieveChunks(query, subjectFilter = 'all', topK = 3) {
  const lowerQuery = (query || '').toLowerCase();
  const pool = subjectFilter && subjectFilter !== 'all'
    ? knowledgeBase.filter(chunk => chunk.subject.toLowerCase() === subjectFilter.toLowerCase())
    : knowledgeBase;

  const explicitIds = extractExplicitTopicIds(query, subjectFilter);
  const broadTopicId = detectBroadSubjectTopicId(lowerQuery);
  if (broadTopicId && !explicitIds.includes(broadTopicId)) {
    explicitIds.push(broadTopicId);
  }
  const queryTokens = tokenize(query);

  const isRevision = lowerQuery.includes('revision strategy') || lowerQuery.includes('diagnosed weak')
    || lowerQuery.includes('weak areas') || lowerQuery.includes('weak in these modules');
  const prefersCompare = lowerQuery.includes(' vs ') || lowerQuery.includes('difference')
    || lowerQuery.includes('compare') || lowerQuery.includes('trade-off') || lowerQuery.includes('why');
  const prefersQa = lowerQuery.includes('missed this interview question') || lowerQuery.includes('pitfall');

  const effectiveTopK = isRevision ? Math.max(topK, 6) : topK;

  const scoredChunks = pool.map(chunk => {
    let score = 0;
    const idLower = (chunk.id || '').toLowerCase();
    const topicIdLower = (chunk.topicId || '').toLowerCase();
    const titleLower = (chunk.title || '').toLowerCase();
    const topicLower = (chunk.topic || '').toLowerCase();

    if (explicitIds.includes(topicIdLower) || explicitIds.includes(idLower)) score += 45;
    if (idLower && lowerQuery.includes(idLower)) score += 40;
    if (topicLower && lowerQuery.includes(topicLower)) score += 24;
    if (titleLower && lowerQuery.includes(titleLower)) score += 20;

    (chunk.keyConcepts || []).forEach(concept => {
      const cLower = String(concept).toLowerCase();
      if (cLower.includes(' ') && cLower.length > 4 && lowerQuery.includes(cLower)) score += 14;
    });

    const titleWords = tokenize(`${chunk.title} ${chunk.topic}`);
    const conceptWords = (chunk.keyConcepts || []).flatMap(c => tokenize(c));
    const contentWords = tokenize(chunk.content);

    queryTokens.forEach(token => {
      if (titleWords.some(w => tokenMatches(token, w))) score += 6;
      if (conceptWords.some(w => tokenMatches(token, w))) score += 5;
      if (contentWords.some(w => tokenMatches(token, w))) score += 1.5;
    });

    if (score >= 3) {
      if (prefersCompare && idLower.endsWith('-compare')) score += 4;
      else if (prefersQa && idLower.endsWith('-qa')) score += 3;
      else if (!prefersCompare && !prefersQa && idLower.endsWith('-core')) score += 2;
    }

    return { chunk, score };
  });

  scoredChunks.sort((a, b) => b.score - a.score);
  const topScore = scoredChunks[0]?.score || 0;

  return scoredChunks
    .filter(item => item.score >= 3)
    .slice(0, effectiveTopK)
    .map(item => ({
      chunk: item.chunk,
      score: item.score,
      confidence: topScore > 0
        ? Math.min(99, Math.max(70, Math.round((item.score / Math.max(topScore, 15)) * 96)))
        : 85
    }));
}

function extractPlainIntro(content) {
  if (!content) return '';
  const idx = content.indexOf('\n\nKey Points:');
  return (idx > 0 ? content.substring(0, idx) : content).trim();
}

function extractFocusedSentences(query, retrievedItems, maxSentences = 2) {
  const lowerQuery = query.toLowerCase();
  const queryTokens = tokenize(query);
  const sentences = [];

  retrievedItems.slice(0, 2).forEach((item, ci) => {
    const content = item.chunk.content || '';
    const parts = content.split(/\n+|(?<=[.!?])\s+(?=[A-Z0-9`])/);
    parts.forEach((raw, si) => {
      let s = raw.trim().replace(/^[•\-*]\s*/, '');
      if (s.length < 18 || s.startsWith('Key Points:') || s.startsWith('Q:')) return;
      s = s.replace(/^A:\s*/, '');
      const sLower = s.toLowerCase();
      const sWords = tokenize(sLower);
      let score = ci === 0 ? 1.5 : 0.5;
      queryTokens.forEach(t => {
        if (sLower.includes(t) || sWords.some(w => tokenMatches(t, w))) score += 3.5;
      });
      if ((lowerQuery.includes('vs') || lowerQuery.includes('difference') || lowerQuery.includes('compare'))
        && (sLower.includes('whereas') || sLower.includes('while ') || sLower.includes(';') || sLower.includes('instead of'))) {
        score += 2.5;
      }
      sentences.push({ text: s, score, order: ci * 100 + si });
    });
  });

  if (sentences.length === 0) {
    return extractPlainIntro(retrievedItems[0]?.chunk?.content || '');
  }

  sentences.sort((a, b) => (b.score - a.score) || (a.order - b.order));
  const chosen = [];
  const seen = new Set();
  for (const ss of sentences) {
    if (chosen.length >= maxSentences) break;
    if (!seen.has(ss.text)) {
      seen.add(ss.text);
      chosen.push(ss);
    }
  }
  chosen.sort((a, b) => a.order - b.order);
  return chosen.map(s => s.text).join(' ');
}

function synthesizeMentorGuidance(studentContext, subjectFilter = 'all') {
  const companyKey = (studentContext?.targetCompany || 'product').toLowerCase();
  const companyLabel = COMPANY_LABELS[companyKey] || COMPANY_LABELS.product;
  const cutoff = COMPANY_CUTOFFS[companyKey] || 85;
  const completed = new Set(studentContext?.completedTopicIds || []);
  const priorities = new Set(COMPANY_PRIORITY_TOPICS[companyKey] || COMPANY_PRIORITY_TOPICS.product);

  const scope = subjectFilter && subjectFilter !== 'all' && isSubjectLive(subjectFilter)
    ? subjectFilter.toLowerCase()
    : null;
  const scopedModules = scope ? getSubjectModules(scope).map(m => ({ ...m, subjectId: scope })) : getAllLiveModules();

  const completedMods = scopedModules.filter(m => completed.has(m.id));
  const pendingMods = scopedModules
    .filter(m => !completed.has(m.id))
    .sort((a, b) => (priorities.has(a.id) ? 0 : 1) - (priorities.has(b.id) ? 0 : 1))
    .slice(0, 3);

  const firstName = studentContext?.userName ? studentContext.userName.split(/\s+/)[0] : 'there';
  const scopeLabel = scope ? `${scope.toUpperCase()} modules` : 'active CS modules';
  let text = `Hi ${firstName} — you have completed **${completedMods.length}/${scopedModules.length}** ${scopeLabel} for **${companyLabel}** (target: ${cutoff}%).`;

  if (typeof studentContext?.latestPercentage === 'number') {
    text += ` Your latest diagnostic is **${studentContext.latestPercentage}%**.`;
  }

  if (pendingMods.length > 0) {
    text += `\n\nNext up for your target:\n${pendingMods.map(m => `• ${scope ? '' : `[${m.subjectId.toUpperCase()}] `} **${m.title}**`).join('\n').replace(/\]  \*\*/g, '] **')}`;
  }

  return { text: text.trim(), details: null, grounded: true, sources: [] };
}

function synthesizeClientAnswer(query, retrievedItems, studentContext) {
  if (retrievedItems.length === 0) {
    return {
      text: "I'm not sure which CS topic you mean—could you rephrase or name the concept (like Paging, Deadlocks, ACID, or TCP)?",
      details: null,
      grounded: false,
      sources: []
    };
  }

  const lowerQuery = query.toLowerCase();
  const useRag = wantsRagOrDeepMode(lowerQuery);
  const queryTokens = tokenize(query);

  if (!useRag) {
    const primary = retrievedItems[0].chunk;
    const isCompare = lowerQuery.includes(' vs ') || lowerQuery.includes('difference') || lowerQuery.includes('compare');
    const forceCore = detectBroadSubjectTopicId(lowerQuery) !== null;
    if (!isCompare && primary.topicId) {
      const coreItem = retrievedItems.find(i => i.chunk.id === `${primary.topicId}-core`);
      if (coreItem) {
        const titleWords = tokenize(`${coreItem.chunk.topic} ${coreItem.chunk.title}`);
        const hits = queryTokens.filter(qt => titleWords.some(tw => tokenMatches(qt, tw))).length;
        if (forceCore || (queryTokens.length > 0 && queryTokens.length <= 4 && hits >= Math.max(1, queryTokens.length - 1))) {
          return { text: extractPlainIntro(coreItem.chunk.content), details: null, grounded: true, sources: [] };
        }
      }
    }
    return { text: extractFocusedSentences(query, retrievedItems, 2), details: null, grounded: true, sources: [] };
  }

  const sources = retrievedItems.map(item => ({
    id: item.chunk.id,
    title: item.chunk.title,
    section: item.chunk.section,
    subject: item.chunk.subject,
    confidence: item.confidence
  }));

  const isRevision = retrievedItems.length > 1 && (
    lowerQuery.includes('revision strategy') || lowerQuery.includes('diagnosed weak')
    || lowerQuery.includes('weak areas') || lowerQuery.includes('weak in these modules')
  );

  if (isRevision) {
    const uniqueByTopic = [];
    const seenTopic = new Set();
    retrievedItems.forEach(item => {
      const key = item.chunk.topicId || item.chunk.id;
      if (!seenTopic.has(key)) {
        seenTopic.add(key);
        uniqueByTopic.push(item.chunk);
      }
    });

    const completed = new Set(studentContext?.completedTopicIds || []);
    let text = `### Targeted Weak-Area Revision Plan\n\n`;
    uniqueByTopic.forEach((c, idx) => {
      const done = c.topicId && completed.has(c.topicId) ? ' (Completed)' : '';
      const firstLine = (c.content || '').split(/\.\s+/)[0] + '.';
      text += `${idx + 1}. **${c.topic}**${done}\n   ${firstLine}\n`;
    });

    const details = uniqueByTopic.map(c => `**${c.title}** (${c.section})\n${c.content}`).join('\n\n');
    return { text: text.trim(), details, grounded: true, sources };
  }

  const primary = retrievedItems[0].chunk;
  const focused = extractFocusedSentences(query, retrievedItems, 3);
  const text = `**${primary.title}**\n\n${focused}`;
  const details = `**Module:** ${primary.topic} (${primary.section})\n\n${primary.content}`;
  return { text, details, grounded: true, sources };
}

function buildContextString(retrievedItems) {
  return retrievedItems
    .map((item, idx) => `--- CHUNK ${idx + 1} [${item.chunk.subject.toUpperCase()} · ${item.chunk.section}: ${item.chunk.title}] ---\n${item.chunk.content}`)
    .join('\n\n');
}

export async function askRagChatbot(query, subjectFilter = 'all', studentContext = null) {
  const cleanQuery = (query || '').trim();
  if (!cleanQuery) {
    return { text: 'Ask me any CS question, or ask what to study next.', details: null, grounded: false, sources: [] };
  }

  // Step 0: Try Spring Boot Backend first (with JWT token when logged in)
  try {
    const API_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL) || 'http://localhost:8080/api';
    const token = typeof localStorage !== 'undefined' ? localStorage.getItem('prep_ai_jwt') : null;
    const isRealJwt = token && !token.startsWith('mock-jwt-') && !token.startsWith('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ');

    const headers = {
      'Content-Type': 'application/json',
      ...(isRealJwt ? { Authorization: `Bearer ${token}` } : {})
    };

    const backendRes = await fetch(`${API_BASE_URL}/chat/ask`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        message: cleanQuery,
        subjectId: subjectFilter === 'all' ? 'all' : subjectFilter.toLowerCase()
      })
    });

    if (backendRes.ok) {
      const data = await backendRes.json();
      if (data && data.reply) {
        return {
          text: data.reply,
          details: data.details || null,
          grounded: Boolean(data.grounded),
          sources: (data.citations || []).map(c => ({
            id: c.chunkId,
            title: c.title,
            section: c.source,
            sourceId: c.sourceId,
            subject: subjectFilter === 'all' ? 'CS' : subjectFilter.toUpperCase(),
            confidence: c.matchPercentage || 95
          }))
        };
      }
    }
  } catch {
    // Backend unreachable; fall back cleanly to client engine
  }

  if (GREETING_REGEX.test(cleanQuery)) {
    const firstName = studentContext?.userName ? ` ${studentContext.userName.split(/\s+/)[0]}` : '';
    return {
      text: `Hi${firstName}! Ask me any CS topic or interview question, and I'll give you a direct answer. If you want textbook sources or deeper notes, just say "with sources" or "deep dive".`,
      details: null,
      grounded: false,
      sources: []
    };
  }

  if (THANKS_REGEX.test(cleanQuery)) {
    return { text: "You're welcome! Let me know if you have another question.", details: null, grounded: false, sources: [] };
  }

  if (NON_CS_REGEX.test(cleanQuery)) {
    return {
      text: 'I can help with Computer Science topics (Operating Systems, DBMS, Computer Networks, OOPs) and your study progress. What technical topic would you like to ask about?',
      details: null,
      grounded: false,
      sources: []
    };
  }

  if (MENTOR_REGEX.test(cleanQuery.toLowerCase())) {
    const effectiveScope = detectExplicitSubjectInQuery(cleanQuery.toLowerCase(), subjectFilter);
    return synthesizeMentorGuidance(studentContext, effectiveScope);
  }

  const retrievedItems = retrieveChunks(cleanQuery, subjectFilter, 3);
  const useRag = wantsRagOrDeepMode(cleanQuery.toLowerCase());

  const apiKey = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GEMINI_API_KEY)
    || (typeof localStorage !== 'undefined' ? localStorage.getItem('prep_ai_gemini_key') : null);

  if (apiKey && retrievedItems.length > 0) {
    try {
      const contextString = buildContextString(retrievedItems);
      const prompt = `You are PrepAI, a concise and helpful CS assistant.
Answer ONLY what the user asked in plain, clear language (2-4 sentences unless they asked for a full walkthrough or revision plan). Do NOT dump extra unrelated concepts.

Reference Context:
${contextString}

User Question: "${cleanQuery}"`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.3, maxOutputTokens: 600 }
          })
        }
      );

      if (response.ok) {
        const data = await response.json();
        const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (candidateText) {
          return {
            text: candidateText,
            details: useRag ? retrievedItems[0]?.chunk?.content || null : null,
            grounded: true,
            sources: useRag ? retrievedItems.map(item => ({
              id: item.chunk.id,
              title: item.chunk.title,
              section: item.chunk.section,
              subject: item.chunk.subject,
              confidence: item.confidence
            })) : []
          };
        }
      }
    } catch (err) {
      console.warn('Gemini API call failed, falling back to local synthesis:', err);
    }
  }

  return synthesizeClientAnswer(cleanQuery, retrievedItems, studentContext);
}
