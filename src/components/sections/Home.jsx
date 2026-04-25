import RevealOnScroll from "../RevealOnScroll";
import { motion } from "framer-motion";


const Home = () => {
    return <section id="home" className="min-h-screen flex items-center justify-center relative">
        <RevealOnScroll>
        <div className="text-center z-10 px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-right">Hi, I'm Jannatul Ferdous</h1>

            <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
                I'm interested in MIS operations and Customer Support, business analysis, and software quality assurance (SQA), with skills in SQL, Tableau, and data reporting. I transform data into actionable insights while ensuring system quality and supporting efficient, data-driven decision-making.
            </p>


            <div className="flex justify-center space-x-4">
                <a href="#projects" className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)]">View Projects</a>
                <a href="/resume.pdf" download className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.2)] hover:bg-blue-500/10">Download Resume</a>
            </div>

            {/* Scroller */}
            <div className="absolute top-120 w-full flex justify-center items-center">
                <a href="#about">
                    <div className="w-[35px] h-[64px] rounded-3xl border-4 border-blue-400 flex justify-center items-start p-2">
                        <motion.div
                            animate={{ y: [0, 24, 0] }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                repeatType: "loop",
                            }}
                            className="w-3 h-3 rounded-full bg-blue-400 mb-1"
                        />
                    </div>
                </a>
            </div>
        </div>
        </RevealOnScroll>
    </section>;
}

export default Home;