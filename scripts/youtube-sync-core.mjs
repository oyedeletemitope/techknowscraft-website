export function durationSeconds(value=''){const m=value.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);return m?Number(m[1]||0)*3600+Number(m[2]||0)*60+Number(m[3]||0):null;}
export function parseInitialData(html){
 const marker=html.match(/(?:var\s+ytInitialData|window\["ytInitialData"\])\s*=\s*/);if(!marker)throw new Error('Shorts tab data unavailable');
 const start=html.indexOf('{',marker.index+marker[0].length);let depth=0,inString=false,escaped=false;
 for(let i=start;i<html.length&&start>=0;i++){const c=html[i];if(inString){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c==='"')inString=false;}else if(c==='"')inString=true;else if(c==='{')depth++;else if(c==='}'&&--depth===0)return JSON.parse(html.slice(start,i+1));}
 throw new Error('Shorts tab data incomplete');
}
export function collectShortIds(data){const ids=new Set();function videoIds(value){if(!value||typeof value!=='object')return;for(const [key,v]of Object.entries(value)){if(key==='videoId'&&typeof v==='string'&&/^[\w-]{11}$/.test(v))ids.add(v);else if(typeof v==='string'){const m=v.match(/\/shorts\/([\w-]{11})(?:\?|$)/);if(m)ids.add(m[1]);}else videoIds(v);}}
 function walk(value){if(!value||typeof value!=='object')return;for(const [key,v]of Object.entries(value)){if(key==='shortsLockupViewModel'||key==='reelItemRenderer')videoIds(v);else walk(v);}}walk(data);return ids;
}
export function classifyFormat(video,known,shortIds){
 if(shortIds.has(video.id))return 'short';
 if(known?.format&&known.format!=='unclassified')return known.format;
 if(/#shorts\b/i.test(`${video.snippet.title} ${video.snippet.description||''}`))return 'short';
 // Duration alone does not prove a video is a Short. Hold ambiguous clips out of the hero.
 const seconds=durationSeconds(video.contentDetails.duration);return seconds!==null&&seconds>180?'video':'unclassified';
}
export async function syncCatalog(previous,{apiKey,shortsPlaylistId,fetcher=fetch,now=()=>new Date().toISOString(),warn=console.warn}){
 if(!apiKey)throw new Error('Set YOUTUBE_API_KEY. No catalog was changed.');
 async function api(resource,params){const url=new URL(`https://www.googleapis.com/youtube/v3/${resource}`);url.search=new URLSearchParams({...params,key:apiKey}).toString();const response=await fetcher(url,{signal:AbortSignal.timeout(15000),redirect:'error'});if(!response.ok)throw new Error(`YouTube ${resource} request failed (${response.status}); existing catalog retained.`);return response.json();}
 const channel=await api('channels',{part:'contentDetails',id:previous.channelId});const uploads=channel.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;if(!uploads)throw new Error('Uploads playlist unavailable.');
 async function playlistIds(playlistId){const ids=new Set(),seen=new Set();let pageToken='';do{if(seen.has(pageToken))throw new Error('Repeated pagination token');seen.add(pageToken);const page=await api('playlistItems',{part:'contentDetails',playlistId,maxResults:'50',...(pageToken?{pageToken}:{})});for(const item of page.items||[])if(/^[\w-]{11}$/.test(item.contentDetails?.videoId))ids.add(item.contentDetails.videoId);pageToken=page.nextPageToken||'';}while(pageToken);return ids;}
 const ids=[...await playlistIds(uploads)];let shortIds=new Set();
 if(shortsPlaylistId)shortIds=await playlistIds(shortsPlaylistId);
 else{try{const url=new URL(previous.channelUrl);if(url.protocol!=='https:'||!['youtube.com','www.youtube.com'].includes(url.hostname)||!/^\/@[\w.-]+\/?$/.test(url.pathname))throw new Error('Invalid channel URL');url.pathname=url.pathname.replace(/\/$/,'')+'/shorts';const response=await fetcher(url,{signal:AbortSignal.timeout(15000),redirect:'error'});if(!response.ok)throw new Error('Shorts tab unavailable');shortIds=collectShortIds(parseInitialData(await response.text()));if(!shortIds.size)throw new Error('No Shorts tab entries');}catch{warn('Shorts tab could not be read. Known formats retained; ambiguous new clips stay out of the hero. Configure YOUTUBE_SHORTS_PLAYLIST_ID for explicit classification.');}}
 const known=new Map(previous.videos.map(v=>[v.youtubeId,v]));const videos=[];
 for(let offset=0;offset<ids.length;offset+=50){const page=await api('videos',{part:'snippet,contentDetails,status',id:ids.slice(offset,offset+50).join(',')});for(const v of page.items||[]){if(!/^[\w-]{11}$/.test(v.id)||v.snippet?.channelId!==previous.channelId||v.status?.privacyStatus!=='public'||v.status.embeddable===false||v.snippet.liveBroadcastContent==='upcoming')continue;const t=v.snippet.thumbnails||{};const thumbnail=t.maxres||t.high||t.medium||t.default;videos.push({youtubeId:v.id,title:v.snippet.title.replace(/techknows+craft/gi,'Techknowscraft'),description:(v.snippet.description||'').replace(/techknows+craft/gi,'Techknowscraft'),publishedAt:v.snippet.publishedAt,duration:v.contentDetails.duration,art:thumbnail?.url||`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,format:classifyFormat(v,known.get(v.id),shortIds)});}}
 if(!videos.length)throw new Error('No public embeddable videos returned; existing catalog retained.');
 videos.sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));const normalize=list=>JSON.stringify([...list].sort((a,b)=>a.youtubeId.localeCompare(b.youtubeId)).map(v=>({youtubeId:v.youtubeId,title:v.title,description:v.description,publishedAt:v.publishedAt,duration:v.duration,art:v.art,format:v.format})));
 return normalize(videos)===normalize(previous.videos)?previous:{...previous,fetchedAt:now(),videos};
}
