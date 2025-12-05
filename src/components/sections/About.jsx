import { RevealOnScroll } from "../RevealOnScroll";


export const About = () => {

    const FrontendSkills=["Python","Java", "HTML",  "CSS","JavaScript","PHP"];
    const BackendSkills=["HTML","CSS","Bootstrap","Tailwind CSS","ReactJS","MySQL","MS Office"];
    

    return(
        <section 
        id="about" 
        className="min-h-screen flex items-center justify-center py-20">

            <RevealOnScroll>

            <div className="max-w-3xl mx-auto px-4 text-left">
                <h2 className="text-3xl font-bold mb-8 bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                    About Me
                </h2>

                <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                    <p className="text-gray-300 mb-6">
                        I’m a tech enthusiast who loves creating digital experiences that combine creativity with functionality. Whether it's designing smooth UI, writing clean code, or experimenting with new tools, I enjoy every part of the development process.<br/>
                        I constantly explore new ideas, build personal projects, and challenge myself to learn something new every day. I believe in solving problems with a simple, user-first approach and staying curious about the future of technology.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl text-white font-bold mb-4">
                                Programming Skills
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {FrontendSkills.map((tech,key)=>(
                                    <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-fulltext-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl text-white font-bold mb-4">
                                Technical Skills
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {BackendSkills.map((tech,key)=>(
                                    <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-fulltext-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                                        {tech}
                                    </span>
                                ))}

                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="rounded-xl p-6 border-white/10 border hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold text-white">🎓Education</h3>
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                            <li>
                                <strong>Bachelor of Computer Applications (BCA)</strong> - T.John Institute of Technology (2023 - 2026)
                            </li>
                            <li>
                                <strong>Higher Secondary (12th)</strong> - National College (2021 - 2023)
                            </li>
                        </ul>
                    </div>

                    <div className="rounded-xl p-6 border-white/10 border hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold text-white">💼Work Experience</h3>
                        <div className="space-y-4 text-gray-300">
                            <div>
                                <h4 className="font-semibold">MIS Intern</h4>
                                <p>Assisted in managing and updating daily MIS reports and data logs.<br/>
                                Performed data cleaning, consolidation, and validation to support accurate reporting.
                                </p>
                                
                            </div>
                            <div>
                                <h4 className="font-semibold">Status</h4>
                                <p>Fresher with strong technical skills and internship exposure.</p>
                            </div>


                        </div>
                    </div>

                </div>
            </div>
            </RevealOnScroll>
        </section>
    )
}