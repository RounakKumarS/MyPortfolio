import { RevealOnScroll } from "../RevealOnScroll";


export const Home = () => {
    return (
    <section 
    id="home" 
    className="min-h-screen flex items-center justify-center relative">

        <RevealOnScroll>
    
    <div className="text-center z-10 px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-right">
            Hi! I'm Rounak Kumar S
        </h1>
        
        <p className="text-gray-300 text-bold text-lg mb-8 max-w-lg mx-auto">
          Turning data, design, and code into real-world impact. 
        </p>

        <h3 className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
            I design and develop simple, powerful digital experiences using modern tools and clean code.<br/> My work reflects creativity, precision, and a strong focus on solving real problems.
        </h3>

        <div className="flex justify-center space-x-4">
            <a href="#projects" className="px-6 py-3 bg-blue-600 text-white rounded font-medium  hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] transition relative overflow-hidden">
                View Projects
            </a>

             <a href="#contact" className="border border-blue-500/50 text-blue-600 py-3 px-6 rounded font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-blue-500/10">
                Contact Me
            </a>

        </div>


    </div>
        </RevealOnScroll>
    </section>
    );
};