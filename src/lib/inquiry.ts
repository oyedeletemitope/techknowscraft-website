export type Inquiry={name:string;company:string;email:string;interest:string;message:string;website?:string;token?:string};
export const inquiryInterests=['Sponsored series','Product demonstration','Event coverage','Interview','Other collaboration'];
export function validateInquiry(value:unknown):{data?:Inquiry;error?:string}{
 if(!value||typeof value!=='object'||Array.isArray(value))return {error:'Invalid request.'};
 const v=value as Record<string,unknown>;
 for(const key of ['name','company','email','interest','message'])if(typeof v[key]!=='string')return {error:'Please complete all fields.'};
 for(const key of ['token','website'])if(v[key]!==undefined&&typeof v[key]!=='string')return {error:'Invalid request.'};
 const d:Inquiry={name:(v.name as string).trim(),company:(v.company as string).trim(),email:(v.email as string).trim(),interest:(v.interest as string).trim(),message:(v.message as string).trim(),token:typeof v.token==='string'?v.token.trim():undefined,website:typeof v.website==='string'?v.website.trim():undefined};
 if(d.name.length<2||d.name.length>100||!d.company||d.company.length>150||!inquiryInterests.includes(d.interest)||d.message.length<20||d.message.length>3000||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)||d.email.length>254||/[\x00-\x1f\x7f]/.test(d.name+d.company+d.email)||(d.token?.length||0)>2048||(d.website?.length||0)>200)return {error:'Check your details. Your message should be between 20 and 3,000 characters.'};
 return {data:d};
}
