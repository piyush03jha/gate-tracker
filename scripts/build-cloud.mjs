import {build} from 'esbuild';
import {existsSync} from 'node:fs';
if(existsSync('.env.local'))process.loadEnvFile('.env.local');
const url=(process.env.SUPABASE_URL||'').trim(),key=(process.env.SUPABASE_PUBLISHABLE_KEY||'').trim();
if(Boolean(url)!==Boolean(key))throw Error('Set both SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY, or neither.');
if(url){const parsed=new URL(url);if(parsed.protocol!=='https:'||parsed.username||parsed.password||parsed.pathname!=='/'||parsed.search||parsed.hash)throw Error('SUPABASE_URL must be an HTTPS project origin.');
 if(!key.startsWith('sb_publishable_'))throw Error('Use a Supabase publishable key (sb_publishable_), never a secret or service-role key.');}
await build({entryPoints:['src/cloud.js'],bundle:true,platform:'browser',format:'esm',target:'es2022',outfile:'public/cloud.js',minify:true,define:{__SUPABASE_URL__:JSON.stringify(url),__SUPABASE_KEY__:JSON.stringify(key)}});
console.log(url?'Cloud sync configured.':'Cloud sync disabled: guest mode.');
