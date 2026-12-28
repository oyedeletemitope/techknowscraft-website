import {safeHttpsUrl} from './security';
import {channelContent,mergeChannelContent} from './youtube';
import {createClient} from '@sanity/client';
export type Person={slug:string;name:string;role:string;bio:string;photograph?:string};
export type Series={slug:string;title:string;description:string;kind:string;art?:string;hosts?:Person[]};
export type Video={slug:string;title:string;description:string;category:string;format:string;duration:string;publishedAt:string;art:string;youtubeId?:string;show?:Series;guests?:Person[];hosts?:Person[];featured?:boolean};
export type Settings={description?:string;youtubeUrl?:string;contactEmail?:string;socials?:{label:string;url:string}[];logo?:string};
export type Content={videos:Video[];shows:Series[];podcasts:Series[];people:Person[];categories:string[];settings:Settings;home?:{featured?:string;shows?:string[];guests?:string[];shorts?:string[]};partnership?:{description?:string;opportunities?:string[]};demo:boolean};
const categories=['Tech News','Artificial Intelligence','Startups','Interviews','Entertainment','Tech Challenges','Tech Lifestyle'];
const shows:Series[]=[{slug:'demo-weekly',title:'The weekly download',description:'A closer look at the week in technology, from the biggest shifts to the ideas worth your attention.',kind:'show',art:'orbit'},{slug:'demo-lab',title:'Inside the lab',description:'Getting hands-on with the ideas changing our world.',kind:'show',art:'chip'}];
const podcasts:Series[]=[{slug:'demo-conversations',title:'Beyond the screen',description:'Conversations about technology, creativity and the people shaping what comes next.',kind:'podcast',art:'sound'}];
const people:Person[]=[{slug:'demo-guest',name:'Guest spotlight',role:'Technology & creativity',bio:'Explore the conversations and perspectives behind the ideas.'}];
const titles=['The AI shift: what happens next?','Your next co-founder might be AI','Big ideas. Built in Africa.','Can you spot the AI fake?','What is actually inside your phone?','The future is a conversation','Three AI tools, one creative challenge','The tech you carry every day','A minute to understand machine learning','Why everyone is talking about chips'];
export const demoContent:Content={demo:true,categories,shows,podcasts,people,settings:{description:'Technology. Culture. A different perspective.'},videos:titles.map((title,i)=>({slug:`demo-${i+1}`,title,description:'Explore the ideas, questions and possibilities shaping our relationship with technology.',category:categories[i%categories.length],format:i>=6?'short':i===5?'podcast':'video',duration:i>=6?'0:58':['18:24','12:08','24:16','08:42','14:32','42:10'][i],publishedAt:'2026-12-01',art:['orbit','chip','city','face','device','sound'][i%6],show:i===5?podcasts[0]:shows[i%2],guests:i===5?people:[],featured:i===0}))};
export const contentQuery=`{
 "videos": *[_type == "video" && defined(slug.current)] | order(publishedAt desc){"slug":slug.current,title,description,"category":categories[0]->name,format,duration,publishedAt,"art":thumbnail.asset->url,youtubeId,featured,"show":show->{title,"slug":slug.current},"hosts":hosts[]->{name,"slug":slug.current,role,bio},"guests":guests[]->{name,"slug":slug.current,role,bio}},
 "shows":*[_type=="show"]{"kind":"show",title,"slug":slug.current,description,"art":artwork.asset->url,"hosts":hosts[]->{name,"slug":slug.current,role,bio}},
 "podcasts":*[_type=="podcast"]{"kind":"podcast",title,"slug":slug.current,description,"art":artwork.asset->url,"hosts":hosts[]->{name,"slug":slug.current,role,bio}},
 "people":*[_type=="person"]{"photograph":photograph.asset->url,name,"slug":slug.current,role,bio},"categories":*[_type=="category"].name,
 "settings":*[_type=="siteSettings"][0]{description,youtubeUrl,contactEmail,socials,"logo":logo.asset->url},
 "home":*[_type=="homepageSettings"][0]{"featured":featuredVideo->slug.current,"shows":featuredShows[]->slug.current,"guests":featuredGuests[]->slug.current,"shorts":selectedShorts[]->slug.current},
 "partnership":*[_type=="partnershipSettings"][0]{description,opportunities}
}`;
export async function getContent():Promise<Content>{
 const projectId=process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
 if(!projectId)return channelContent();
 const data=await createClient({projectId,dataset:process.env.NEXT_PUBLIC_SANITY_DATASET||'production',apiVersion:'2026-01-01',useCdn:true}).fetch<Omit<Content,'demo'>>(contentQuery,{}, {next:{revalidate:60}});
 const settings=data.settings||{};
 return mergeChannelContent({...data,settings:{...settings,youtubeUrl:safeHttpsUrl(settings.youtubeUrl),socials:settings.socials?.flatMap(s=>{const url=safeHttpsUrl(s.url);return url?[{...s,url}]:[]})},demo:false});
}
export function filterVideos(videos:Video[],q='',category='',format='',show='',order='newest') { const term=q.trim().toLowerCase(); return videos.filter(v=>(!category||v.category===category)&&(!format||v.format===format)&&(!show||v.show?.slug===show)&&(!term||[v.title,v.description,v.category,v.show?.title,...(v.guests||[]).map(g=>g.name)].join(' ').toLowerCase().includes(term))).sort((a,b)=>order==='oldest'?a.publishedAt.localeCompare(b.publishedAt):b.publishedAt.localeCompare(a.publishedAt)); }
export function youtubeId(input:string){if(/^[\w-]{11}$/.test(input))return input;try{const u=new URL(input);if(!['youtube.com','www.youtube.com','m.youtube.com','youtu.be'].includes(u.hostname)||u.protocol!=='https:')return null;const id=u.hostname==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.split('/')[2];return id&&/^[\w-]{11}$/.test(id)?id:null;}catch{return null;}}
