export const MAX_SECONDS=86400;
export function newClock({id,date,mode='stopwatch',target=1500,subjectId='',topicId='',now=Date.now()}){
 if(!['stopwatch','countdown'].includes(mode)||!Number.isInteger(target)||target<60||target>MAX_SECONDS)throw Error('Invalid timer duration');
 return {id,date,mode,target,subjectId,topicId,elapsed:0,started:now,status:'running'};
}
export const limit=c=>c.mode==='countdown'?c.target*1000:MAX_SECONDS*1000;
export function elapsedMs(c,now=Date.now()){return Math.min(limit(c),Math.max(0,c.elapsed+(c.status==='running'?Math.max(0,now-c.started):0)))}
export function clockTick(c,now=Date.now()){if(c.status==='running'&&elapsedMs(c,now)>=limit(c))return {...c,elapsed:limit(c),started:null,status:'finished'};return c}
export function pauseClock(c,now=Date.now()){c=clockTick(c,now);return c.status==='running'?{...c,elapsed:elapsedMs(c,now),started:null,status:'paused'}:c}
export function resumeClock(c,now=Date.now()){return c.status==='paused'?{...c,started:now,status:'running'}:c}
export function finishClock(c,now=Date.now()){return {...pauseClock(c,now),status:'finished',started:null}}
export function clockSeconds(c,now=Date.now()){return Math.floor(elapsedMs(c,now)/1000)}
export function clockDisplay(c,now=Date.now()){return c.mode==='countdown'?Math.max(0,c.target-Math.floor(elapsedMs(c,now)/1000)):clockSeconds(c,now)}
export function formatClock(s){return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':')}
export function validClock(c){return !!c&&typeof c.id==='string'&&!!c.id&&typeof c.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(c.date)&&Number.isFinite(Date.parse(c.date))&&new Date(c.date).toISOString().slice(0,10)===c.date&&['stopwatch','countdown'].includes(c.mode)&&Number.isInteger(c.target)&&c.target>=60&&c.target<=MAX_SECONDS&&typeof c.subjectId==='string'&&typeof c.topicId==='string'&&Number.isFinite(c.elapsed)&&c.elapsed>=0&&c.elapsed<=limit(c)&&['running','paused','finished'].includes(c.status)&&(c.status==='running'?Number.isFinite(c.started):c.started===null)}
export function clockSession(c){const seconds=clockSeconds(c);if(c.status!=='finished'||seconds<1)throw Error('Finish a non-empty session first');return {id:'clock-'+c.id,date:c.date,subjectId:c.subjectId,topicId:c.topicId,minutes:Math.max(1,Math.round(seconds/60)),seconds,note:c.mode==='countdown'?'Countdown timer':'Stopwatch'}}
