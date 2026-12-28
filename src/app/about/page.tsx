import Link from 'next/link';
import {ArrowDown,ArrowUpRight,Radio,Mic,Users,Gamepad2,Compass,Play} from 'lucide-react';
import {getContent} from '@/lib/content';
import {Artwork} from '@/components/cards';
import {pageMetadata} from '@/lib/seo';

export const metadata=pageMetadata('About Techknowscraft','Technology has a story. We bring it to life. Meet the technology media and entertainment brand connecting people, ideas and stories around the world.','/about');

const formats=[
 {icon:Radio,title:'Tech news & trends',text:'We break down developments in technology, artificial intelligence, startups and the digital economy—what’s happening, and why it matters.'},
 {icon:Mic,title:'Podcasts & conversations',text:'Meaningful conversations with innovators, industry professionals, entrepreneurs and creative thinkers. Their experiences. Their perspectives. Their ideas.'},
 {icon:Users,title:'Interviews & human stories',text:'Behind every product, company and innovation is a human story. We spotlight the people building, creating and contributing to the technology ecosystem.'},
 {icon:Gamepad2,title:'Tech entertainment & challenges',text:'Technology can be fun, competitive and surprising. We explore its lighter, more creative side through games, challenges and entertaining formats.'},
 {icon:Compass,title:'Tech culture & lifestyle',text:'Beyond products and announcements, we explore how technology influences creativity, work, entertainment, relationships and everyday life.'},
];

export default async function About(){
 const content=await getContent();
 const videos=content.videos.filter(v=>v.format==='video').slice(0,3);
 return <div className="about-page">
  <section className="about-hero wrap" aria-labelledby="about-title">
   <div className="about-hero-copy"><span className="eyebrow">ABOUT TECHKNOWSCRAFT</span><h1 id="about-title">Technology has a story.<br/><em>We bring it to life.</em></h1><p>Technology shapes how we live, work and connect. Behind every innovation are people, ideas and stories worth exploring.</p><p>At Techknowscraft, we bring those stories closer to you.</p><a className="text-link" href="#our-story">Get to know us <ArrowDown size={17}/></a></div>
   <div className="about-collage" aria-label="Explore conversations from Techknowscraft">{videos.map((v,i)=><Link className={`about-still still-${i+1}`} key={v.slug} href={`/videos/${v.slug}`} aria-label={`Watch ${v.title}`}><Artwork art={v.art} label={v.title}/><span className="about-still-play"><Play size={18} fill="currentColor"/></span></Link>)}<span className="collage-caption">REAL PEOPLE. FRESH PERSPECTIVES.</span></div>
  </section>

  <section className="about-intro wrap" id="our-story" aria-labelledby="story-title"><span className="eyebrow">OUR STORY</span><div><h2 id="story-title">Curiosity is where<br/><em>the connection begins.</em></h2><div><p>We are a technology-focused media and entertainment brand creating engaging video content that informs, inspires and sparks curiosity.</p><p>From the latest developments in artificial intelligence to conversations with innovators, entrepreneurs and creators, we explore technology through storytelling that is accessible, entertaining and relevant.</p><p>Techknowscraft connects audiences around the world with the ideas, people and innovations shaping technology and everyday life.</p></div></div></section>

  <section className="about-formats wrap" aria-labelledby="formats-title"><div className="section-heading"><div><span className="eyebrow">WHAT WE DO</span><h2 id="formats-title">Many formats.<br/>One curious mind.</h2></div><p>Original video content, conversations<br/>and entertainment. Always worth watching.</p></div><div className="about-format-grid">{formats.map(({icon:Icon,title,text},i)=><article className="about-format" key={title}><div className="format-top"><Icon size={24} strokeWidth={1.5}/><span>0{i+1}</span></div><h3>{title}</h3><p>{text}</p></article>)}<div className="about-format format-invitation"><span className="eyebrow">FIND YOUR NEXT PERSPECTIVE</span><h3>There’s a story<br/>waiting for you.</h3><Link className="text-link" href="/videos">Explore our videos <ArrowUpRight size={20}/></Link></div></div></section>

  <section className="about-purpose wrap" aria-label="Our mission and vision"><article><span className="eyebrow">OUR MISSION</span><h2>Make technology<br/><em>feel closer.</em></h2><p>To make technology more accessible, engaging and relatable through informative storytelling, meaningful conversations and creative entertainment.</p></article><article><span className="eyebrow">OUR VISION</span><h2>Connect people.<br/><em>Inspire possibility.</em></h2><p>To become a globally recognized technology media and entertainment brand that connects people, ideas and innovation through compelling stories and original experiences.</p></article></section>

  <section className="about-questions wrap" aria-labelledby="questions-title"><div><span className="eyebrow">MORE THAN THE HEADLINES</span><h2 id="questions-title">The best stories<br/>start with<br/><em>better questions.</em></h2><p>Technology moves fast. Understanding it takes more than following announcements and product launches. These are the questions that keep us curious.</p></div><ol><li>Who is building the next big idea?</li><li>What problems are they trying to solve?</li><li>How will emerging technologies change our lives?</li><li>What can we learn from the people creating them?</li></ol></section>

  <section className="about-world wrap" aria-labelledby="world-title"><div className="world-visual" aria-hidden="true"><div className="world-globe"><span/><span/><span/><span/></div><span className="world-orbit"/><i className="world-dot dot-one"/><i className="world-dot dot-two"/><i className="world-dot dot-three"/></div><div><span className="eyebrow">CURIOSITY WITHOUT BORDERS</span><h2 id="world-title">Different perspectives.<br/><em>A connected world.</em></h2><p>Technology crosses borders, and so do the stories we tell. We explore innovations, experiences and perspectives from around the world, bringing diverse voices into conversations about our digital future.</p><p>Our curiosity has no geographical limits. We believe conversations about technology should include different voices, experiences and ideas from around the world.</p></div></section>

  <section className="about-partner wrap" aria-labelledby="collaborate-title"><span className="eyebrow">WORK WITH US</span><div><h2 id="collaborate-title">A story to share?<br/><em>Let’s bring it to life.</em></h2><div><p>We welcome opportunities to collaborate with brands, technology companies, innovators, creators and organizations that share our interest in technology and storytelling.</p><p>From interviews and original programming to creative campaigns, sponsored content and event coverage, let’s explore a partnership that creates value for our audiences and collaborators.</p><Link href="/partner" className="button">Partner with us <ArrowUpRight size={18}/></Link></div></div></section>
  <p className="about-signoff wrap">Techknowscraft.<span>Technology, stories, and everything in between.</span></p>
 </div>;
}
