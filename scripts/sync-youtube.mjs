import {readFile,writeFile,rename} from 'node:fs/promises';
import {syncCatalog} from './youtube-sync-core.mjs';
const target=new URL('../src/lib/youtube-catalog.json',import.meta.url);
try{const previous=JSON.parse(await readFile(target,'utf8'));const next=await syncCatalog(previous,{apiKey:process.env.YOUTUBE_API_KEY,shortsPlaylistId:process.env.YOUTUBE_SHORTS_PLAYLIST_ID});if(next===previous){console.log('No channel changes. Catalog unchanged.');}else{const temporary=new URL('../src/lib/youtube-catalog.json.tmp',import.meta.url);await writeFile(temporary,JSON.stringify(next,null,2)+'\n');await rename(temporary,target);console.log(`Updated ${next.videos.length} public videos. Rebuild/redeploy to publish.`);}}
catch(error){console.error(error.message);process.exitCode=1;}
