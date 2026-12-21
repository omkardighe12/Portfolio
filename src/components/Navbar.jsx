import {useEffect,useState} from 'react';import {Menu,X,Sun,Moon} from 'lucide-react';
const items=['Home','About','Skills','Projects','Certifications','Education','Contact'];
export default function Navbar(){
const [open,setOpen]=useState(false);
const [dark,setDark]=useState(()=>{try{const t=localStorage.getItem('theme');if(t)return t==='dark'}catch{}return matchMedia('(prefers-color-scheme: dark)').matches});
useEffect(()=>{document.documentElement.classList.toggle('dark',dark);try{localStorage.setItem('theme',dark?'dark':'light')}catch{}},[dark]);
return(<header className="sticky top-0 z-20 border-b border-slate-200/70 bg-paper/85 backdrop-blur dark:border-slate-800 dark:bg-navy/85">
<nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
<a href="#home" className="font-display text-xl font-extrabold">Omkar Dighe</a>
<div className="order-2 flex gap-3">
<button onClick={()=>setDark(!dark)} aria-label="Toggle dark mode">{dark?<Sun/>:<Moon/>}</button>
<button className="lg:hidden" onClick={()=>setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open?<X/>:<Menu/>}</button></div>
<ul className={`${open?'flex':'hidden'} order-3 w-full flex-col gap-4 py-4 lg:order-1 lg:ml-auto lg:mr-8 lg:flex lg:w-auto lg:flex-row lg:py-0`}>
{items.map(i=><li key={i}><a className="hover:text-blue" href={'#'+i.toLowerCase()} onClick={()=>setOpen(false)}>{i}</a></li>)}</ul>
</nav></header>)}
