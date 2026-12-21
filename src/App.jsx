import {MotionConfig} from 'framer-motion';import Navbar from './components/Navbar';import Hero from './components/Hero';import Contact from './components/Contact';
import {About,Skills,Projects,Certifications,Education} from './components/Content';
export default function App(){return(<MotionConfig reducedMotion="user"><Navbar/><main><Hero/><About/><Skills/><Projects/><Certifications/><Education/><Contact/></main>
<footer className="border-t border-slate-200 py-8 text-center text-sm dark:border-slate-800">© {new Date().getFullYear()} Omkar Dighe</footer></MotionConfig>)}
