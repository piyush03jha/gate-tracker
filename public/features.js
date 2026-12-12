import {dayKey,topicReady,taskStats,summary,validState} from './model.js';
export const categories=['Conceptual','Calculation','Silly mistake','Time management','Other'];
export const intervals=[1,3,7,14,30,60,90];
export const dateOK=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
export const shift=(date,n)=>{const x=new Date(date+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
export const daysBetween=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/86400000);
export function extend(s){return {...s,revisions:s.revisions??[],mistakes:s.mistakes??[],sessions:s.sessions??[],goals:s.goals??{exam:'',deadline:'',dailyMinutes:180}}}
export function validExtended(s){
 if(!validState(s))return false;
 s=extend(s);const str=x=>typeof x==='string',int=x=>Number.isSafeInteger(x)&&x>=0,unique=a=>new Set(a.map(x=>x?.id)).size===a.length;
 const link=(sid,tid)=>str(sid)&&str(tid)&&(!sid?!tid:s.subjects.some(x=>x.id===sid&&(!tid||x.topics.some(t=>t.id===tid))));
 const base=x=>x&&str(x.id)&&x.id&&dateOK(x.date)&&link(x.subjectId,x.topicId);
 return ['revisions','mistakes','sessions'].every(k=>Array.isArray(s[k])&&unique(s[k]))&&s.revisions.every(x=>base(x)&&x.topicId&&int(x.stage)&&x.stage<intervals.length&&dateOK(x.due))&&s.mistakes.every(x=>base(x)&&categories.includes(x.category)&&str(x.question)&&x.question.trim()&&str(x.correction)&&typeof x.resolved==='boolean'&&str(x.testId)&&(!x.testId||s.tests.some(t=>t.id===x.testId)))&&s.sessions.every(x=>base(x)&&int(x.minutes)&&x.minutes>0&&x.minutes<=1440&&(x.seconds===undefined||int(x.seconds)&&x.seconds>0&&x.seconds<=86400)&&str(x.note))&&s.goals&&['exam','deadline'].every(k=>s.goals[k]===''||dateOK(s.goals[k]))&&(!s.goals.exam||!s.goals.deadline||s.goals.deadline<=s.goals.exam)&&int(s.goals.dailyMinutes)&&s.goals.dailyMinutes>0&&s.goals.dailyMinutes<=1440&&new Set(s.revisions.map(x=>x.topicId)).size===s.revisions.length;
}
export function reconcile(s,today=dayKey()){
 s=extend(s);const lookup=new Map(s.subjects.flatMap(x=>x.topics.map(t=>[t.id,x.id]))), subjects=new Set(s.subjects.map(x=>x.id)),tests=new Set(s.tests.map(x=>x.id));
 const keepLink=x=>({...x,subjectId:subjects.has(x.subjectId)?x.subjectId:'',topicId:lookup.get(x.topicId)===x.subjectId?x.topicId:''});
 s.mistakes=s.mistakes.map(x=>({...keepLink(x),testId:tests.has(x.testId)?x.testId:''}));s.sessions=s.sessions.map(keepLink);
 s.revisions=s.revisions.filter(x=>lookup.get(x.topicId)===x.subjectId);
 const seen=new Set(s.revisions.map(x=>x.topicId));
 for(const subject of s.subjects)for(const t of subject.topics)if(t.theory&&!seen.has(t.id)){s.revisions.push({id:'revision-'+t.id,subjectId:subject.id,topicId:t.id,date:today,stage:0,due:shift(today,1)});seen.add(t.id)}
 return s;
}
export function review(r,rating,today=dayKey()){const stage=rating==='again'?0:rating==='hard'?r.stage:Math.min(intervals.length-1,r.stage+(rating==='easy'?2:1));return {...r,date:today,stage,due:shift(today,rating==='again'?1:intervals[stage])}}
export function dueReviews(s,today=dayKey()){return s.revisions.filter(r=>r.due<=today&&s.subjects.some(x=>x.id===r.subjectId&&x.topics.some(t=>t.id===r.topicId&&t.theory))).sort((a,b)=>a.due.localeCompare(b.due))}
export function weakTopics(s,threshold=60){return s.subjects.flatMap(subject=>subject.topics.map(t=>{const tests=s.tests.filter(x=>x.type==='topic'&&x.topicId===t.id).sort((a,b)=>a.date.localeCompare(b.date)).slice(-3);const average=tests.length?tests.reduce((n,x)=>n+x.score/x.max*100,0)/tests.length:null;const unresolved=s.mistakes.filter(x=>x.topicId===t.id&&!x.resolved).length;return {subjectId:subject.id,topicId:t.id,subject:subject.name,name:t.name,average,count:tests.length,unresolved,weak:average!==null&&average<threshold}})).filter(x=>x.weak||x.unresolved>0).sort((a,b)=>(a.average??101)-(b.average??101)||b.unresolved-a.unresolved)}
export const sessionMinutes=x=>x.seconds===undefined?x.minutes:x.seconds/60;
export function studyMinutes(s,date){return s.sessions.filter(x=>x.date===date).reduce((n,x)=>n+sessionMinutes(x),0)}
export function report(s,start,end){const within=x=>x.date>=start&&x.date<=end;const sessions=s.sessions.filter(within),tasks=s.tasks.filter(within),tests=s.tests.filter(within),mistakes=s.mistakes.filter(within);return {start,end,minutes:sessions.reduce((n,x)=>n+sessionMinutes(x),0),activeDays:new Set(sessions.map(x=>x.date)).size,tasks:taskStats(tasks),tests:tests.length,mocks:summary(tests),mistakes:mistakes.length,resolved:mistakes.filter(x=>x.resolved).length,subjects:s.subjects.map(x=>({name:x.name,minutes:sessions.filter(y=>y.subjectId===x.id).reduce((n,y)=>n+sessionMinutes(y),0),tests:tests.filter(y=>y.subjectIds.includes(x.id)).length})).sort((a,b)=>b.minutes-a.minutes)}}
export function deadlineStats(s,today=dayKey()){const topics=s.subjects.flatMap(x=>x.topics),remaining=topics.filter(t=>!topicReady(t,s.tests)).length,days=s.goals.deadline?daysBetween(today,s.goals.deadline):null;return {remaining,days,examDays:s.goals.exam?daysBetween(today,s.goals.exam):null,perWeek:days!==null&&days>0?Math.ceil(remaining*7/days):null}}
