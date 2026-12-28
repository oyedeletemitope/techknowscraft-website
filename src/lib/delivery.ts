import type {Inquiry} from './inquiry';
export type DeliveryConfig={provider:'resend';apiKey:string;from:string;to:string}|{provider:'webhook';url:string};
const mailbox=(value:string|undefined)=>Boolean(value&&value.length<=254&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value)&&!/[\r\n\x00]/.test(value));
export function getDeliveryConfig(env:Record<string,string|undefined>=process.env):DeliveryConfig|null {
 if(env.CONTACT_DELIVERY_ENABLED!=='true')return null;
 if((env.CONTACT_DELIVERY_PROVIDER||'resend')==='resend'){
  if(!env.RESEND_API_KEY||!mailbox(env.CONTACT_FROM_EMAIL)||!mailbox(env.CONTACT_TO_EMAIL))return null;
  return {provider:'resend',apiKey:env.RESEND_API_KEY,from:env.CONTACT_FROM_EMAIL!,to:env.CONTACT_TO_EMAIL!};
 }
 if(env.CONTACT_DELIVERY_PROVIDER==='webhook'&&env.CONTACT_WEBHOOK_URL){try{const url=new URL(env.CONTACT_WEBHOOK_URL);if(url.protocol==='https:'&&!url.username&&!url.password)return {provider:'webhook',url:url.href};}catch{}}
 return null;
}
export async function deliverInquiry(data:Inquiry,config:DeliveryConfig):Promise<void>{
 const message={name:data.name,company:data.company,email:data.email,interest:data.interest,message:data.message};
 const response=await fetch(config.provider==='resend'?'https://api.resend.com/emails':config.url,{
  method:'POST',headers:{'Content-Type':'application/json',...(config.provider==='resend'?{Authorization:`Bearer ${config.apiKey}`}:{})},
  body:JSON.stringify(config.provider==='resend'?{from:`Techknowscraft <${config.from}>`,to:[config.to],reply_to:data.email,subject:`Techknowscraft inquiry: ${data.interest}`,text:[`Name: ${data.name}`,`Company: ${data.company}`,`Email: ${data.email}`,`Interest: ${data.interest}`,'',data.message].join('\n')}:message),
  signal:AbortSignal.timeout(10000),redirect:'error',cache:'no-store',
 });
 if(!response.ok)throw new Error('Inquiry delivery failed');
 if(config.provider==='resend'){const result:unknown=await response.json();if(!result||typeof result!=='object'||!('id' in result)||typeof result.id!=='string'||!result.id.trim())throw new Error('Inquiry delivery was not acknowledged');}
}
