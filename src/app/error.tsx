'use client';
export default function ErrorPage({reset}:{reset:()=>void}){return <div className="wrap section page-intro"><h1>The feed is taking a break.</h1><p>Content could not be loaded. Please try again.</p><button className="button" onClick={reset}>Try again</button></div>}
