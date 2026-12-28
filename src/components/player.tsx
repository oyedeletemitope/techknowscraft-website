'use client';
import {useState} from 'react';
import {Play,Share2} from 'lucide-react';
import {Artwork} from './cards';
import {youtubeId} from '@/lib/content';
export function Player({id,art,title,short=false}:{id?:string;art:string;title:string;short?:boolean}){const [playing,setPlaying]=useState(false);const valid=id?youtubeId(id):null;return <div className={`player ${short?'vertical-player':''}`}>{playing&&valid?<iframe title={title} src={`https://www.youtube-nocookie.com/embed/${valid}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>:<><Artwork art={art} label={title}/><div className="player-overlay">{valid?<button className="button" onClick={()=>setPlaying(true)}><Play size={20}/> Play video</button>:<p>Video unavailable<br/><small>Please check back later.</small></p>}</div></>}</div>}
export function Share(){const [status,setStatus]=useState('Share episode');return <button className="button secondary" onClick={async()=>{try{await navigator.clipboard.writeText(location.href);setStatus('Link copied')}catch{setStatus('Copy the URL from your address bar')}}}><Share2 size={16}/>{status}</button>}
