import {Zap,Flame,Puzzle,Smile,Award,GraduationCap,Github} from 'lucide-react';
import Section from './Section';import {skills,projects,certs,education,links} from '../data';
export function About(){return(<Section id="about" title="About me"><div className="grid gap-10 md:grid-cols-2">
<p className="text-lg leading-relaxed">I am an enthusiastic MCA student at Trinity Academy of Engineering, Pune. I have completed my B.Sc. in Computer Science with an 8.13 CGPA. I am interested in Data Analytics, Artificial Intelligence and Machine Learning. I enjoy learning new technologies, exploring datasets and developing practical projects. My goal is to continuously improve my technical knowledge and build a successful career in the technology industry.</p>
<ul className="grid grid-cols-2 gap-4">{[[Zap,'Quick Learner'],[Flame,'Hardworking'],[Puzzle,'Problem Solving'],[Smile,'Positive Attitude']].map(([I,t])=><li key={t} className="card font-semibold"><I className="mb-3 text-blue"/>{t}</li>)}</ul></div></Section>)}
export function Skills(){return(<Section id="skills" title="Technical skills"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
{Object.entries(skills).map(([k,v])=><div key={k} className="card"><h3 className="mb-4 text-xl">{k}</h3><div className="flex flex-wrap gap-2">{v.map(s=><span key={s} className="tag">{s}</span>)}</div></div>)}</div></Section>)}
export function Projects(){return(<Section id="projects" title="Featured projects"><div className="space-y-8">
{projects.map(p=><article key={p.title} className="card grid overflow-hidden !p-0 transition hover:shadow-xl md:grid-cols-[2fr_3fr]">
<div className="bg-gradient-to-br from-navy to-blue p-8 text-white"><h3 className="!text-white text-3xl">{p.title}</h3><p className="mt-3 text-slate-200">{p.type}</p></div>
<div className="p-8"><p>{p.text}</p><ul className="mt-3 list-disc pl-5">{p.points.map(x=><li key={x}>{x}</li>)}</ul>
<div className="my-5 flex flex-wrap gap-2">{p.tags.map(t=><span key={t} className="tag">{t}</span>)}</div>
<a className="btn" href={p.repo||links.github} target="_blank" rel="noreferrer"><Github size={18}/>{p.repo?'View code':'GitHub profile'}</a></div></article>)}</div></Section>)}
export function Certifications(){return(<Section id="certifications" title="Certifications"><div className="grid gap-5 md:grid-cols-3">
{certs.map(([t,o])=><div key={t} className="card border-t-4 !border-t-lav"><Award className="mb-6 text-blue" size={32}/><h3 className="text-xl">{t}</h3><p className="mt-2">{o}</p></div>)}</div></Section>)}
export function Education(){return(<Section id="education" title="Education"><ol className="space-y-8 border-l-2 border-blue/30 pl-8">
{education.map(([d,c,w])=><li key={d}><GraduationCap className="mb-2 text-blue"/><h3 className="text-2xl">{d}</h3><p>{c}</p><p className="text-sm opacity-75">{w}</p></li>)}</ol></Section>)}
