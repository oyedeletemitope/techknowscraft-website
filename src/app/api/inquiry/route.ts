import {getDeliveryConfig,deliverInquiry} from '@/lib/delivery';
import {validateInquiry} from '@/lib/inquiry';
import {isAllowedOrigin,readLimitedBody,BodyTooLargeError,validTurnstile} from '@/lib/security';
export async function POST(request:Request){
 const reply=(message:string,status:number)=>Response.json({message},{status,headers:{'Cache-Control':'no-store'}});
 if(!isAllowedOrigin(request,process.env.NEXT_PUBLIC_SITE_URL))return reply('Request origin is not allowed.',403);
 if(request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')return reply('Use JSON for this request.',415);
 let input:unknown;try{input=JSON.parse(await readLimitedBody(request));}catch(error){return reply(error instanceof BodyTooLargeError?'Request is too large.':'Invalid request.',error instanceof BodyTooLargeError?413:400);}
 const {data,error}=validateInquiry(input);if(error||!data)return reply(error||'Invalid request.',400);
 if(data.website)return reply('Unable to submit this inquiry.',400);
 const delivery=getDeliveryConfig(),secret=process.env.TURNSTILE_SECRET_KEY;
 if(!delivery||!secret)return reply('Inquiries are temporarily unavailable. Your message was not sent.',503);
 if(!data.token)return reply('Please complete the abuse protection check.',400);
 try{
 const check=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret,response:data.token}),signal:AbortSignal.timeout(10000),redirect:'error',cache:'no-store'});
 const hostname=new URL(request.headers.get('origin')!).hostname;
 if(!check.ok||!validTurnstile(await check.json(),hostname))return reply('Verification expired. Refresh and try again.',400);
 await deliverInquiry(data,delivery);
 return reply('Your inquiry has been submitted. Thank you.',200);
 }catch{return reply('Delivery failed. Please try again later.',502);}
}
