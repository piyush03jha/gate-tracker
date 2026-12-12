import {createClient} from '@supabase/supabase-js';
const url=__SUPABASE_URL__, key=__SUPABASE_KEY__;
export const cloud=url&&key?createClient(url,key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
export async function readCloud(userId){const {data,error}=await cloud.from('tracker_states').select('data,revision').eq('user_id',userId).maybeSingle();if(error)throw error;return data}
export async function writeCloud(userId,data,revision){
 if(revision===null){const result=await cloud.from('tracker_states').insert({user_id:userId,data,revision:1}).select('revision').single();if(result.error?.code==='23505')return null;if(result.error)throw result.error;return result.data.revision}
 const result=await cloud.from('tracker_states').update({data,revision:revision+1,updated_at:new Date().toISOString()}).eq('user_id',userId).eq('revision',revision).select('revision').maybeSingle();
 if(result.error)throw result.error;return result.data?.revision??null;
}
