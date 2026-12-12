export function cloudConfig(env) {
 const read=name=>(env[name]||'').trim();
 const pairs=[
  [read('NEXT_PUBLIC_SUPABASE_URL'),read('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY')],
  [read('SUPABASE_URL'),read('SUPABASE_PUBLISHABLE_KEY')]
 ];
 const [url,key]=pairs.find(([u,k])=>u&&k)??['',''];
 if(!url&&pairs.some(([u,k])=>u||k))throw Error('Incomplete Supabase credentials: set a matching URL and publishable key pair.');
 if(!url&&env.VERCEL==='1'&&env.VERCEL_ENV==='production')throw Error('Production requires Supabase credentials. Connect the integration or configure the environment variables, then redeploy.');
 if(url){const parsed=new URL(url);if(parsed.protocol!=='https:'||parsed.username||parsed.password||parsed.pathname!=='/'||parsed.search||parsed.hash)throw Error('Supabase URL must be an HTTPS project origin.');
 if(!key.startsWith('sb_publishable_'))throw Error('Use a Supabase publishable key (sb_publishable_), never a secret or service-role key.');}
 return {url,key};
}
