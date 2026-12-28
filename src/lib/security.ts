export function safeHttpsUrl(value:unknown):string|undefined {
 if(typeof value!=='string')return;try{const url=new URL(value);if(url.protocol==='https:'&&!url.username&&!url.password)return url.href;}catch{}return;
}
export function isAllowedOrigin(request:Request,configuredUrl?:string):boolean {
 try{const origin=new URL(request.headers.get('origin')||'');if(!['http:','https:'].includes(origin.protocol))return false;
 if(configuredUrl)return origin.origin===new URL(configuredUrl).origin;
 // Without deployment configuration, accept loopback preview traffic only.
 return ['localhost','127.0.0.1','[::1]'].includes(origin.hostname)&&origin.host===request.headers.get('host');
 }catch{return false;}
}
export class BodyTooLargeError extends Error {}
export async function readLimitedBody(request:Request,maxBytes=16000):Promise<string>{
 const length=request.headers.get('content-length');if(length&&(!/^\d+$/.test(length)||Number(length)>maxBytes))throw new BodyTooLargeError();
 if(!request.body)return '';const reader=request.body.getReader();const chunks:Uint8Array[]=[];let bytes=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>maxBytes){void reader.cancel();throw new BodyTooLargeError();}chunks.push(value);}}finally{reader.releaseLock();}
 const result=new Uint8Array(bytes);let offset=0;for(const chunk of chunks){result.set(chunk,offset);offset+=chunk.byteLength;}return new TextDecoder().decode(result);
}
export function validTurnstile(value:unknown,hostname:string):boolean {if(!value||typeof value!=='object')return false;const v=value as Record<string,unknown>;return v.success===true&&v.hostname===hostname&&v.action==='inquiry';}
