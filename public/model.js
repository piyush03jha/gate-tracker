export function blank(){return {version:1,subjects:[],tasks:[],tests:[]}}

export function dayKey(d=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d).filter(x=>x.type!=='literal').sort((a,b)=>['year','month','day'].indexOf(a.type)-['year','month','day'].indexOf(b.type)).map(x=>x.value).join('-')}

export function percent(n,d){return d>0?Math.round(n/d*100):0}

export function taskStats(tasks){return {total:tasks.length,done:tasks.filter(t=>t.actual>=t.target).length,rate:percent(tasks.filter(t=>t.actual>=t.target).length,tasks.length)}}

export function topicReady(t,tests){return t.theory && t.pyqTarget>0 && t.pyqDone>=t.pyqTarget && tests.some(x=>x.type==='topic'&&x.topicId===t.id)}

export function testSeries(tests,type='full'){return tests.filter(x=>x.type===type).slice().sort((a,b)=>a.date.localeCompare(b.date)).map(x=>({...x,pct:x.score/x.max*100}))}

export function summary(tests,type='full'){const s=testSeries(tests,type);return {count:s.length,best:s.length?Math.max(...s.map(x=>x.pct)):null,average:s.length?s.reduce((a,x)=>a+x.pct,0)/s.length:null,latest:s.at(-1)?.pct??null,change:s.length>1?s.at(-1).pct-s.at(-2).pct:null}}

export function subjectStats(subject,tests){const topics=subject.topics;return {total:topics.length,ready:topics.filter(t=>topicReady(t,tests)).length,theory:topics.filter(t=>t.theory).length,pyqDone:topics.reduce((a,t)=>a+t.pyqDone,0),pyqTarget:topics.reduce((a,t)=>a+t.pyqTarget,0),topicTests:tests.filter(x=>x.type==='topic'&&x.subjectIds.includes(subject.id)).length,subjectTests:tests.filter(x=>x.type==='subject'&&x.subjectIds.includes(subject.id)).length,mixedTests:tests.filter(x=>x.type==='mixed'&&x.subjectIds.includes(subject.id)).length}}

export function validState(s){const str=x=>typeof x==='string',num=x=>typeof x==='number'&&Number.isFinite(x),integer=x=>Number.isSafeInteger(x)&&x>=0,date=x=>str(x)&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x,id=x=>str(x)&&x.length>0,unique=a=>new Set(a).size===a.length;if(!s||s.version!==1||!['subjects','tasks','tests'].every(k=>Array.isArray(s[k])))return false;if(!s.subjects.every(x=>x&&id(x.id)&&str(x.name)&&x.name.trim()&&Array.isArray(x.topics)&&x.topics.every(t=>t&&id(t.id)&&str(t.name)&&t.name.trim()&&typeof t.theory==='boolean'&&integer(t.pyqDone)&&integer(t.pyqTarget))))return false;const ids=s.subjects.map(x=>x.id),topics=s.subjects.flatMap(x=>x.topics.map(t=>t.id));if(!unique(ids)||!unique(topics))return false;const linked=(sid,tid)=>!tid||s.subjects.some(x=>x.id===sid&&x.topics.some(t=>t.id===tid));return unique(s.tasks.map(x=>x?.id))&&unique(s.tests.map(x=>x?.id))&&s.tasks.every(t=>t&&id(t.id)&&date(t.date)&&str(t.title)&&t.title.trim()&&['Study','PYQ','Topic test','Subject test','Mixed test','Full mock','Revision','Other'].includes(t.kind)&&str(t.subjectId)&&(!t.subjectId||ids.includes(t.subjectId))&&str(t.topicId)&&linked(t.subjectId,t.topicId)&&integer(t.target)&&t.target>0&&integer(t.actual)&&str(t.note))&&s.tests.every(t=>t&&id(t.id)&&date(t.date)&&str(t.name)&&t.name.trim()&&['topic','subject','mixed','full'].includes(t.type)&&Array.isArray(t.subjectIds)&&unique(t.subjectIds)&&t.subjectIds.every(x=>ids.includes(x))&&str(t.topicId)&&num(t.score)&&num(t.max)&&t.max>0&&t.score<=t.max&&t.score>=-t.max&&str(t.note)&&integer(t.correct)&&integer(t.wrong)&&integer(t.skipped)&&(t.type==='topic'?t.subjectIds.length===1&&!!t.topicId&&linked(t.subjectIds[0],t.topicId):t.topicId===''&&(t.type==='subject'?t.subjectIds.length===1:t.type==='mixed'?t.subjectIds.length>=2:true)))}

// Syllabus transcribed from the supplied GATE CS & IT index photographs.
const GATE_CS_SYLLABUS = [
  [
    "dbms",
    "Database Management System",
    [
      "Database Design and ER Model",
      "Functional Dependency and Normalization",
      "Transaction and Concurrency Control",
      "Relational Algebra, SQL Queries, TRC",
      "File Organization and Indexing"
    ]
  ],
  [
    "os",
    "Operating System",
    [
      "Process Management & CPU Scheduling",
      "Process Synchronization",
      "Deadlocks",
      "Memory Management",
      "File System & Disk Management"
    ]
  ],
  [
    "cn",
    "Computer Networks",
    [
      "Basic Concepts and IPv4 Addressing",
      "Data Link Layer",
      "MAC Sublayer",
      "Network Layer",
      "Transport Layer",
      "Application Layer"
    ]
  ],
  [
    "coa",
    "Computer Organization and Architecture",
    [
      "Machine Instruction and Addressing Modes",
      "ALU and Control Unit",
      "Instruction Pipelining",
      "Memory Hierarchy",
      "I/O Interface"
    ]
  ],
  [
    "c",
    "C Programming",
    [
      "Data Types and Operators",
      "Control Flow Statements",
      "Functions and Storage Classes",
      "Pointers and Strings"
    ]
  ],
  [
    "ds",
    "Data Structures",
    [
      "Arrays and Linked List",
      "Stacks and Queues",
      "Trees",
      "Hashing"
    ]
  ],
  [
    "algo",
    "Algorithms",
    [
      "Asymptotic Analysis",
      "Divide and Conquer",
      "Greedy Techniques",
      "Graph Based Algorithm",
      "Dynamic Programming",
      "Miscellaneous Topics"
    ]
  ],
  [
    "cd",
    "Compiler Design",
    [
      "Introduction to Compiler",
      "Lexical Analysis",
      "Syntax Analysis",
      "Syntax Directed Translation",
      "Intermediate Code Generation",
      "Code Optimization",
      "Runtime Environment"
    ]
  ],
  [
    "toc",
    "Theory of Computation",
    [
      "Finite Automata and Transducer",
      "Regular Expression",
      "Regular Language and Grammar",
      "Context Free Language and Context Free Grammar",
      "Turing Machine (Recursive and RELs)",
      "Undecidability and Reducibility"
    ]
  ],
  [
    "dl",
    "Digital Logic",
    [
      "Number System and Binary Codes",
      "Boolean Algebra, Logic Gates and K-Maps",
      "Combinational Logic Circuits",
      "Sequential Circuits"
    ]
  ],
  [
    "dm",
    "Discrete Mathematics",
    [
      "Propositional Logic",
      "Sets, Relations and Functions",
      "Graph Theory",
      "Combinatorics"
    ]
  ],
  [
    "em",
    "Engineering Mathematics",
    [
      "Linear Algebra",
      "Basic Calculus",
      "Probability and Statistics"
    ]
  ],
  ["ga", "General Aptitude", ["Quantitative Aptitude", "Analytical Aptitude", "Spatial Aptitude", "Verbal Aptitude"]]
];

export function mergeGateSyllabus(state) {
  const next = JSON.parse(JSON.stringify(state));
  const normalize = name => name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
  const subjectIds = new Set(next.subjects.map(s => s.id));
  const topicIds = new Set(next.subjects.flatMap(s => s.topics.map(t => t.id)));
  const uniqueId = (base, used) => { let candidate = base, i = 2; while (used.has(candidate)) candidate = base + '-' + i++; used.add(candidate); return candidate; };
  const aliases = {dbms:['DBMS','Database Management Systems'],os:['OS','Operating Systems'],cn:['CN'],coa:['COA'],c:['C','Programming in C','C Language'],ds:['DS'],algo:['DAA'],cd:['CD'],toc:['TOC'],dl:['DL','Digital Electronics'],dm:['DM'],em:['EM','Engineering Maths'],ga:['GA','Aptitude']};
  for (const [code, name, names] of GATE_CS_SYLLABUS) {
    const match = [name, ...(aliases[code] || [])].map(normalize);
    let subject = next.subjects.find(s => match.includes(normalize(s.name)));
    if (!subject) { subject = {id:uniqueId('gate-cs-'+code, subjectIds), name, topics:[]}; next.subjects.push(subject); }
    for (const [i, topicName] of names.entries()) {
      if (!subject.topics.some(t => normalize(t.name) === normalize(topicName))) {
        subject.topics.push({id:uniqueId('gate-cs-'+code+'-topic-'+(i+1),topicIds),name:topicName,theory:false,pyqTarget:0,pyqDone:0});
      }
    }
  }
  return next;
}
export function starterState() { return mergeGateSyllabus(blank()); }
