/** All text and links of the site. Edit here; no component needs to change. */

export const settings = {
  /** Paste the Google Play link here when the app is live. Empty shows `androidStatus` instead. */
  playStoreUrl: '',
  androidStatus: 'Android: signed beta build',
  /** Put a square photo in public/ and write its path here, e.g. '/photo.webp'. Empty shows the initials. */
  photo: '',
  resumeUrl: '/Neelesh-Nishant-Resume.pdf',
}

export const person = {
  name: 'Neelesh Nishant',
  initials: 'NN',
  role: 'AI Full Stack Engineer',
  city: 'Chennai',
  country: 'India',
  email: 'neeleshnishant05@gmail.com',
  linkedin: 'https://www.linkedin.com/in/neelesh-nishant-7774b0234',
  github: 'https://github.com/NeeleshNishant05',
  lead: 'I build AI products end to end:',
  leadRest: 'the agent, the API, the mobile app, and the server it runs on.',
}

export const seo = {
  title: 'Neelesh Nishant, AI Full Stack Engineer',
  description:
    'AI Full Stack Engineer in Chennai. I built Picolingua, an English-learning platform with a grounded AI tutor, for web, Android, and Chrome on one API.',
}

export const picolinguaUrl = 'https://picolingua.duckdns.org'

export const proof = [
  { value: '3 platforms', label: 'on 1 API' },
  { value: '91.5%', label: 'retrieval hit-rate@1' },
  { value: '1,800+', label: 'automated tests' },
]

export type SectionId =
  | 'picolingua' | 'tutor' | 'problems' | 'architecture' | 'projects'
  | 'experience' | 'skills' | 'how-i-work' | 'education' | 'contact'

export const sections: { id: SectionId; title: string }[] = [
  { id: 'picolingua', title: 'Picolingua' },
  { id: 'tutor', title: 'Follow one question through the tutor' },
  { id: 'problems', title: 'Hard problems I solved' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'projects', title: 'More projects' },
  { id: 'experience', title: 'Experience' },
  { id: 'skills', title: 'Skills' },
  { id: 'how-i-work', title: 'How I work' },
  { id: 'education', title: 'Education and certifications' },
  { id: 'contact', title: 'Contact' },
]

export const caseStudy = {
  meta: 'Solo project, December 2026',
  intro: 'An English-learning platform with an AI tutor, built for Tamil speakers first.',
  problem:
    'Learners meet new English words in videos, books, and chats, but their learning app does not know about them. General chatbots also give confident grammar answers with no source.',
  features: [
    '63 grammar lessons, 603 quiz questions, and 548 words in 14 decks',
    'Pico, an AI tutor that answers from the lessons and cites them, plus a study plan and a placement test',
    'Reading, listening, writing feedback, role play, and shadow speaking practice',
    'Spaced repetition, XP, streaks, and a league',
    'A movie player and a book reader where any word can be tapped for its meaning',
    'Words saved in the browser sync with the app',
  ],
  status: ['Web app: live', 'Chrome extension'],
  webShot: {
    src: '/shots/web.webp',
    alt: 'Picolingua home page: “Read it, hear it, say it in English”, beside a short story in which a tapped word shows its Tamil meaning.',
    caption: 'Web app',
  },
  phoneShots: [
    { src: '/shots/lesson.webp', alt: 'A lesson on sentence parts, with one picture for each rule and a right and a wrong example.', caption: 'A picture for each rule' },
    { src: '/shots/pico.webp', alt: 'Pico corrects “She go to school” to “She goes to school” and explains the rule.', caption: 'Pico corrects a sentence' },
    { src: '/shots/word.webp', alt: 'The word “storm” tapped in a book, with its Tamil meaning and English definitions.', caption: 'A word tapped in a book' },
    { src: '/shots/roleplay.webp', alt: 'A role play in a clothes shop, with one of four goals reached.', caption: 'Role play in a shop' },
  ],
}

/* ---------- The tutor graph ---------- */

export type NodeId =
  | 'safety' | 'classify' | 'rewrite' | 'retrieve' | 'rerank'
  | 'grade' | 'generate' | 'check' | 'hedge' | 'finalize'

export const graphNodes: Record<NodeId, { label: string; why: string }> = {
  safety: { label: 'Safety check', why: 'No model may read a message before it is moderated.' },
  classify: { label: 'Classify intent', why: 'Small talk or a correction does not need a search, so only real questions pay for one.' },
  rewrite: { label: 'Rewrite query', why: 'Learners write the way they speak. The search needs the grammar term.' },
  retrieve: { label: 'Retrieve', why: 'Vector search finds the meaning, text search finds the exact word, and rank fusion joins both lists.' },
  rerank: { label: 'Rerank', why: 'A model reads each passage against the question, which is more exact than distance between vectors.' },
  grade: { label: 'Grade passages', why: 'Weak passages must not reach the answer. It is cheaper to search again than to be wrong.' },
  generate: { label: 'Generate', why: 'The answer is written only from passages that passed, and it cites them.' },
  check: { label: 'Check grounding', why: 'Each claim is compared with its source, because a model can add facts that no lesson contains.' },
  hedge: { label: 'Hedged reply', why: 'After two unsupported answers, quoting the lesson is safer than a third attempt.' },
  finalize: { label: 'Finalize', why: 'The complete answer is moderated once more before the learner sees it.' },
}

export type Step = { node: NodeId; here: string }
export type Example = { id: string; name: string; result: string; question: string; steps: Step[] }

export const examples: Example[] = [
  {
    id: 'a',
    name: 'Good passages',
    result: 'A cited answer',
    question: 'Why do we say “she goes” and not “she go”?',
    steps: [
      { node: 'safety', here: 'The message is harmless and goes on.' },
      { node: 'classify', here: 'This is a grammar question, so the search path starts.' },
      { node: 'rewrite', here: 'It becomes “subject-verb agreement, third person singular -s”.' },
      { node: 'retrieve', here: 'Both searches find the lesson “Subject and Verb Agreement”.' },
      { node: 'rerank', here: 'The passage about he, she, and it moves to the top.' },
      { node: 'grade', here: 'The best passages score above the minimum. No second search is needed.' },
      { node: 'generate', here: 'Pico explains the rule with one example and links the lesson.' },
      { node: 'check', here: 'Every claim is in the lesson.' },
      { node: 'finalize', here: 'The learner gets a cited answer.' },
    ],
  },
  {
    id: 'b',
    name: 'Weak passages',
    result: 'The query is rewritten',
    question: 'when i use the one with had before another past thing?',
    steps: [
      { node: 'safety', here: 'The message is harmless and goes on.' },
      { node: 'classify', here: 'The wording is unclear, but it is a grammar question.' },
      { node: 'rewrite', here: 'First attempt: “use of had in the past”.' },
      { node: 'retrieve', here: 'The search returns passages about “have” and “has”.' },
      { node: 'rerank', here: 'Every passage gets a low score.' },
      { node: 'grade', here: 'Nothing is good enough. The graph goes back; it may do so at most 2 times.' },
      { node: 'rewrite', here: 'Second attempt: “past perfect, earlier of two past events”.' },
      { node: 'retrieve', here: 'Now the lesson “Past Perfect” is found.' },
      { node: 'rerank', here: 'The passage about the order of two events moves to the top.' },
      { node: 'grade', here: 'The passages pass.' },
      { node: 'generate', here: 'Pico explains the past perfect and links the lesson.' },
      { node: 'check', here: 'Every claim is in the lesson.' },
      { node: 'finalize', here: 'The learner gets a cited answer, one search later.' },
    ],
  },
  {
    id: 'c',
    name: 'Unsupported answer',
    result: 'A hedged reply',
    question: 'Do native speakers ever say “I am knowing”?',
    steps: [
      { node: 'safety', here: 'The message is harmless and goes on.' },
      { node: 'classify', here: 'This is a grammar question.' },
      { node: 'rewrite', here: 'It becomes “state verbs in the present continuous”.' },
      { node: 'retrieve', here: 'The lesson “Present Continuous” is found.' },
      { node: 'rerank', here: 'The passage about verbs such as “know” moves to the top.' },
      { node: 'grade', here: 'The passages pass.' },
      { node: 'generate', here: 'The answer adds a claim about how often native speakers say it.' },
      { node: 'check', here: 'No lesson supports that claim. The answer is rejected.' },
      { node: 'generate', here: 'One new attempt. The claim is still there in other words.' },
      { node: 'check', here: 'Rejected again. There is no third attempt.' },
      { node: 'hedge', here: 'Pico says that it is not sure and quotes the rule from the lesson.' },
      { node: 'finalize', here: 'The learner gets a careful reply and not an invented fact.' },
    ],
  },
]

/* ---------- Hard problems ---------- */

export const problems = [
  {
    title: 'An AI tutor that can say “I’m not sure”',
    problem: 'A language model answers a grammar question with the same confidence when it is wrong.',
    decision: 'Each answer is checked against the retrieved lessons. An unsupported answer is regenerated once, then replaced by a hedged reply that quotes the lesson.',
    tradeoff: 'Text is not streamed word by word, because it must first be moderated and checked as a whole.',
  },
  {
    title: 'Retrieval that is measured, not guessed',
    problem: 'Search over lessons can look good in a demo and still miss the right lesson for real questions.',
    decision: 'Vector and text search, Reciprocal Rank Fusion, and LLM reranking, measured on 118 golden questions: 91.5% hit-rate@1, 100% hit-rate@5, and 0.958 MRR. An evaluation gate has minimum scores.',
    tradeoff: 'Every new lesson also needs new golden questions. A test fails when a lesson has none.',
  },
  {
    title: 'Translating a word inside another app',
    problem: 'Learners meet unknown words in chats and videos, where a learning app normally cannot see them.',
    decision: 'A Kotlin Accessibility service finds the word under the finger, even in the subtitles of a paused YouTube video, and shows its Tamil meaning. Text leaves the phone only after a tap.',
    tradeoff: 'It needs a sensitive Android permission, so the app explains what it can read before it asks. Words that are part of a picture cannot be read.',
  },
  {
    title: 'Reading subtitles out of movie files',
    problem: 'Subtitles are often inside the movie file, and a movie is too large and too private to upload.',
    decision: 'Kotlin parsers for MP4 and Matroska containers read the subtitle tracks on the phone. The movie is never uploaded.',
    tradeoff: 'I maintain the parsers myself, and they read text subtitles only, not subtitles stored as pictures.',
  },
  {
    title: 'AI that cannot create a surprise bill',
    problem: 'One busy learner, or one script, can use up the AI budget of everybody.',
    decision: 'Token budgets per learner, per plan, and for everybody together, plus atomic counters for translation: 50 parallel requests took exactly what the limit allowed.',
    tradeoff: 'A learner at a limit has to wait. The cost of an AI answer is known only afterwards, so a few answers can pass the token limit.',
  },
  {
    title: 'Developing an AI product without paying for each test',
    problem: 'Tests that call a real model cost money, are slow, and give a different result each time.',
    decision: 'A deterministic mock provider with the same interface as OpenAI. The automated tests make no paid calls.',
    tradeoff: 'The mock does not understand language, so answer quality still needs a separate evaluation with the real model.',
  },
]

/* ---------- Architecture ---------- */

export const architecture = {
  clients: ['Web app', 'Android app', 'Chrome extension'],
  edge: [
    { name: 'Caddy', note: 'HTTPS' },
    { name: 'Nginx', note: 'web files, proxy' },
  ],
  api: { name: 'Express API', note: 'routes, controllers, services, repositories' },
  groups: [
    { title: 'Data', items: [{ name: 'MongoDB Atlas', note: 'data and vectors' }, { name: 'Redis', note: 'cache, queue' }] },
    { title: 'Background', items: [{ name: 'BullMQ workers', note: 'long jobs' }] },
    { title: 'Outside services', items: [{ name: 'OpenAI', note: '' }, { name: 'Google Translate', note: '' }, { name: 'Razorpay', note: 'payments' }] },
  ],
  choices: [
    ['Layers', 'Routes, controllers, services, and repositories, each with one job.'],
    ['Validation', 'Zod checks requests, environment, and model output.'],
    ['Sessions', 'Refresh tokens rotate, and reuse is detected. Tokens are in encrypted storage on Android and in httpOnly cookies on the web.'],
    ['Moderation', 'Messages and answers are moderated. If the check fails, nothing passes.'],
    ['Payments', 'A payment counts only after the server confirms it with Razorpay.'],
  ],
}

/* ---------- Projects and experience ---------- */

export const projects = [
  {
    id: 'real-estate',
    name: 'Agentic AI Real Estate Assistant',
    status: 'Deployed. The live AI endpoints are paused to control costs.',
    text: 'Multi-agent workflows with checkpointing and graph memory, semantic property search, versioned prompts, and a voice agent.',
    stack: 'Python, FastAPI, LangChain, LangGraph, RAG, Redis Queue, Hugging Face, MCP',
  },
  {
    id: 'weaver',
    name: 'Weaver, an AI collaboration platform',
    status: '',
    text: 'An AI assistant that answers in context when users tag it in a chat, with real-time updates and notifications.',
    stack: 'React, React Native, Node.js, Laravel, WebSockets',
  },
]

export const job = {
  company: 'Onexfort',
  title: 'Full Stack Developer and Mobile App Developer',
  dates: 'June 2023 – September 2025',
  city: 'Chennai',
  points: [
    'Built real-time AI chat with React Native, Laravel Echo, and Pusher, using the OpenAI Assistants API, embeddings search, function calling, and @agent tagging.',
    'Built 15+ reusable React components used in 5+ modules, cutting development time by 20%.',
    'Cut API response time by 30% through caching and endpoint design.',
    'Built push notifications for all app states with Android 13+ permissions, and resolved 50+ production bugs.',
    'Ran Node.js on AWS EC2 with Nginx, SSL, and PM2 zero-downtime deployments, with OTP and email through Amazon SES.',
  ],
}

/* ---------- Skills. The second value is the section that proves the skill. ---------- */

type Proof = 'picolingua' | 'tutor' | 'problems' | 'architecture' | 'real-estate' | 'weaver' | 'experience' | 'how-i-work'
export type Skill = string | [name: string, proof: Proof]

export const skills: { group: string; items: Skill[] }[] = [
  {
    group: 'AI engineering',
    items: [
      ['OpenAI API', 'architecture'], ['Assistants API', 'experience'], ['function calling', 'experience'], ['embeddings', 'experience'],
      ['LangChain', 'real-estate'], ['LangGraph (Python and JavaScript)', 'tutor'], ['RAG', 'tutor'], ['hybrid search', 'problems'],
      ['Reciprocal Rank Fusion', 'problems'], ['reranking', 'problems'], ['RAG evaluation', 'problems'], 'LLM-as-judge', ['guardrails', 'tutor'],
      ['moderation', 'architecture'], ['multi-agent and multi-model orchestration', 'real-estate'], ['checkpointing', 'real-estate'],
      ['graph memory', 'real-estate'], ['agent tagging', 'experience'], ['voice agents', 'real-estate'],
      ['Model Context Protocol (MCP)', 'real-estate'], ['Hugging Face CLI', 'real-estate'],
    ],
  },
  { group: 'Prompt engineering', items: ['zero-shot', 'few-shot', 'structured output', 'chain-of-thought', ['prompt serialization and versioning', 'real-estate']] },
  {
    group: 'Frontend',
    items: [['React.js', 'experience'], 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Vite', 'TanStack Query', 'Zustand', 'Yup', 'react-select', 'CKEditor', 'FullCalendar', ['Chrome extensions', 'picolingua']],
  },
  { group: 'Mobile', items: [['React Native', 'picolingua'], ['Kotlin native modules', 'problems'], ['Android Accessibility Service', 'problems'], ['Firebase Cloud Messaging', 'experience']] },
  {
    group: 'Backend',
    items: [
      ['Node.js', 'architecture'], ['Express.js', 'architecture'], ['FastAPI', 'real-estate'], ['Laravel', 'weaver'], 'PHP', 'REST APIs',
      ['WebSockets (Laravel Echo, Pusher)', 'experience'], 'Server-Sent Events', ['BullMQ', 'architecture'], ['Redis Queue', 'real-estate'],
      ['Zod', 'architecture'], 'Pydantic', 'JWT', 'Google OAuth', ['Razorpay', 'architecture'],
    ],
  },
  { group: 'Python concurrency', items: ['Asyncio', 'multithreading', 'multiprocessing', 'multiprocessing Queue', 'GIL-aware design'] },
  { group: 'Databases', items: [['MongoDB', 'architecture'], ['Atlas Vector Search', 'architecture'], 'PostgreSQL', 'MySQL', ['Redis', 'architecture'], 'Firebase'] },
  {
    group: 'Cloud and DevOps',
    items: [['AWS EC2', 'experience'], ['AWS SES', 'experience'], 'security groups', 'SSH', 'Oracle Cloud', 'Docker', ['Nginx', 'architecture'], ['Caddy', 'architecture'], ['PM2', 'experience'], ['zero-downtime deployment', 'experience']],
  },
  { group: 'Testing and tools', items: ['Vitest', 'Supertest', 'Playwright', 'Git', 'Cursor', ['Claude Code', 'how-i-work']] },
]

export const howIWork =
  'I use AI coding tools every day, and I own the result. Picolingua was built with Claude Code under written architecture rules, with lint and tests before each commit. I decide what to build, set the limits, and verify the outcome.'

export const education = {
  degree: 'B.Tech, Mechanical Engineering',
  school: 'Periyar Maniammai Institute of Science and Technology',
  dates: '2016 – 2020',
  certifications: ['React.js', 'JavaScript Essentials', 'SQL', 'Node.js', 'Python'],
}
