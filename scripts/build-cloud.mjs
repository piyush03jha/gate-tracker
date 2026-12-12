import {cloudConfig} from './cloud-config.mjs';
import {build} from 'esbuild';
import {existsSync} from 'node:fs';
if(existsSync('.env.local'))process.loadEnvFile('.env.local');
const {url,key}=cloudConfig(process.env);
await build({entryPoints:['src/cloud.js'],bundle:true,platform:'browser',format:'esm',target:'es2022',outfile:'public/cloud.js',minify:true,define:{__SUPABASE_URL__:JSON.stringify(url),__SUPABASE_KEY__:JSON.stringify(key)}});
console.log(url?'Cloud sync configured.':'Cloud sync disabled: guest mode.');
