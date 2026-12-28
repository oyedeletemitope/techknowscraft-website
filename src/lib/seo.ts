import type {Metadata} from 'next';
export function pageMetadata(title:string,description:string,path:string,image?:string):Metadata {const base=process.env.NEXT_PUBLIC_SITE_URL;return {title,description,...(base?{alternates:{canonical:base+path},openGraph:{title,description,url:base+path,...(image?.startsWith('https://')?{images:[image]}:{})}}:{})};}
