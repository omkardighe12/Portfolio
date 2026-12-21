import {motion} from 'framer-motion';
export default function Section({id,title,children}){return(
<section id={id} className="mx-auto max-w-6xl px-5 py-20">
<motion.h2 initial={{opacity:.3,x:-12}} whileInView={{opacity:1,x:0}} viewport={{once:true}} className="mb-10 text-3xl font-extrabold md:text-4xl">{title}</motion.h2>
{children}</section>)}
