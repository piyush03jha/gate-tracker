import test from 'node:test';import assert from 'node:assert/strict';import {cloudConfig} from '../scripts/cloud-config.mjs';
const url='https://example.supabase.co',key='sb_publishable_test';
test('Vercel integration aliases enable authentication',()=>assert.deepEqual(cloudConfig({NEXT_PUBLIC_SUPABASE_URL:url,NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:key,VERCEL:'1',VERCEL_ENV:'production'}),{url,key}));
test('legacy local configuration and guest mode work',()=>{assert.deepEqual(cloudConfig({SUPABASE_URL:url,SUPABASE_PUBLISHABLE_KEY:key}),{url,key});assert.deepEqual(cloudConfig({}),{url:'',key:''})});
test('missing production config fails instead of silently enabling guest mode',()=>assert.throws(()=>cloudConfig({VERCEL:'1',VERCEL_ENV:'production'}),/Production requires/));
test('reject incomplete credentials and secret keys',()=>{assert.throws(()=>cloudConfig({NEXT_PUBLIC_SUPABASE_URL:url}));assert.throws(()=>cloudConfig({SUPABASE_URL:url,SUPABASE_PUBLISHABLE_KEY:'sb_secret_test'}))});
test('integration complete pair takes precedence',()=>assert.deepEqual(cloudConfig({NEXT_PUBLIC_SUPABASE_URL:url,NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:key,SUPABASE_URL:'https://other.supabase.co',SUPABASE_PUBLISHABLE_KEY:'sb_publishable_other'}),{url,key}));
