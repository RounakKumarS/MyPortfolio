import { RevealOnScroll } from "../RevealOnScroll";


export const Projects = () => {
    return (
    <section 
    id="projects" 
    className="min-h-screen flex items-center justify-center py-20">

        <RevealOnScroll>
    
    <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                    Featured Projects
                </h2>
                <div className="grid grid-cols-1 text-left md:grid-cols-2 gap-6">

                    <div className="p-6 rounded-xlborder border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition" >
                        <h3 className="text-white text-xl font-bold mb-2">Titanic Flask ML Model</h3>
                        <p className="text-gray-300 mb-4">TitanicFalseMLModel is an experimental machine learning project based on the Titanic survival dataset. Instead of aiming for maximum accuracy, the model intentionally generates incorrect or altered predictions to study bias, error behavior, and model robustness. It serves as a playful yet insightful exploration of ML prediction patterns.</p>
                    
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["Python","Pandas","NumPy","Scikit-learn"].map((tech,key)=>(
                                 <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-fulltext-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                            {tech}
                                        </span>
                            ))}
                        </div>
                        <div className="flex items-center">
                            <a 
                            href="https://github.com/RounakKumarS/TitanicFlaskMLModel" 
                            className="text-blue-400 hover:text-blue-300 transition-colors my-4">
                                View Project ➡
                            </a>
                        </div>
                    </div>


                    <div className="p-6 rounded-xlborder border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition" >
                        <h3 className="text-white text-xl font-bold mb-2">Todo List</h3>
                        <p className="text-gray-300 mb-4">Todos List is a simple and efficient task-management application built using React. It allows users to create, view, and delete daily tasks with a clean and responsive interface. All tasks are saved in the browser using localStorage.

                        </p>
                    
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["ReactJS","Bootstrap"].map((tech,key)=>(
                                 <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-fulltext-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                            {tech}
                                        </span>
                            ))}
                        </div>
                        <div className="flex items-center">
                            <a 
                            href="https://github.com/RounakKumarS/TodoList" 
                            className="text-blue-400 hover:text-blue-300 transition-colors my-4">
                                View Project ➡
                            </a>
                        </div>
                    </div>

                     <div className="p-6 rounded-xlborder border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition" >
                        <h3 className="text-white text-xl font-bold mb-2">Object and Gesture Detection Model</h3>
                        <p className="text-gray-300 mb-4">This project implements a (CNN)-based detection system capable of identifying both objects and hand gestures from images or live video feed. The model is designed to perform feature extraction, classification, and prediction using deep learning techniques, providing a unified solution for gesture recognition and object detection tasks.
                        </p>
                    
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["Python","TensorFlow","NumPy","Seaborn","CNN","Google Colab"].map((tech,key)=>(
                                 <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-fulltext-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                            {tech}
                                        </span>
                            ))}
                        </div>
                        <div className="flex items-center">
                            <a 
                            href="https://github.com/RounakKumarS/cnn-object-and-gesture-detection" 
                            className="text-blue-400  hover:text-blue-300 transition-colors my-4">
                                View Project ➡
                            </a>
                        </div>
                    </div>

                        <div className="p-6 rounded-xlborder border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition" >
                        <h3 className="text-white text-xl font-bold mb-2">Personal Portfolio </h3>
                        <p className="text-gray-300 mb-4">Personal Portfolio Website built with ReactJS, showcasing my skills, projects, and work experience. Features include Home, About, Education, Projects, and Contact sections, with responsive design and modern UI, demonstrating front-end development and design capabilities.
                            </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {["ReactJS","Tailwind CSS"].map((tech,key)=>(
                                 <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-fulltext-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                            {tech}
                                        </span>
                            ))}
                        </div>
                        <div className="flex items-center">
                            <a 
                            href="https://github.com/RounakKumarS/MyPortfolio" 
                            className="text-blue-400  hover:text-blue-300 transition-colors my-4">
                                View Project ➡
                            </a>
                        </div>
                    </div>

                </div>

    </div>
        </RevealOnScroll>
    </section>
    );
};