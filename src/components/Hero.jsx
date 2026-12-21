import {motion} from 'framer-motion';import {Github,Linkedin,Download,ArrowRight,Mail} from 'lucide-react';import {links} from '../data';
export default function Hero(){return(
<section id="home" className="bg-gradient-to-br from-blue/10 via-transparent to-lav/20">
<div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-28">
<div><h1 className="text-5xl font-extrabold leading-[1.05] md:text-7xl">Hello, I'm Omkar Dighe.</h1>
<p className="mt-5 text-lg font-semibold">MCA Student | Aspiring Data Analyst | AI & ML Enthusiast</p>
<p className="mt-4 max-w-xl leading-relaxed">Passionate about transforming data into meaningful insights and building practical technology solutions. Currently exploring Python, SQL, Data Analytics, Artificial Intelligence and Machine Learning.</p>
<div className="mt-8 flex flex-wrap gap-3">
<a className="btn main" href="#projects">View My Projects<ArrowRight size={18}/></a>
<a className="btn" href={links.resume} download>Download Resume<Download size={18}/></a>
<a className="btn" href="#contact">Contact Me<Mail size={18}/></a></div>
<div className="mt-6 flex gap-4">
<a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
<a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a></div></div>
<motion.div initial={{rotate:0,y:16}} animate={{rotate:2,y:0}} transition={{duration:.8}} className="overflow-hidden rounded-3xl bg-navy font-mono text-sm text-slate-200 shadow-2xl shadow-blue/30 ring-1 ring-white/10">
<pre className="whitespace-pre-wrap p-6 leading-7"><span className="text-lav">SELECT</span> focus, tool{'\n'}<span className="text-lav">FROM</span> omkar{'\n'}<span className="text-lav">WHERE</span> curious = <span className="text-blue">TRUE</span>;</pre>
<table className="w-full bg-white/5 text-left"><tbody>
{[['focus','tool'],['Data analysis','Pandas'],['Databases','SQL'],['Visualization','Seaborn'],['AI and ML','Python']].map(([a,b],i)=><tr key={a} className={`border-t border-white/10 ${i?'':'text-lav'}`}><td className="px-6 py-3">{a}</td><td className="px-6">{b}</td></tr>)}
</tbody></table></motion.div></div></section>)}
