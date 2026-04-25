import RevealOnScroll from "../RevealOnScroll";


const About = () => {
    const analyticSkill = ["Python", "SQL", "Tableau", "Excel", "MS Visio", "Jira", "Lucidchart", "MS Office"];
    const testingSkills = ["PlayWright", "JMeter", "TestRail", "TestimIO", "Postman", "Automation Testing", "Manual Testing"];
    const others = ["Git", "GitHub", "Overleaf"];

    return <section id="about" className="min-h-screen flex items-center justify-center py-20">
        <RevealOnScroll>
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">About Me</h2>

                <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all space-y-4">
                    <p className="text-gray-300 mb-6">Turning ideas into reliable software and actionable data insights, with a strong interest in software testing, research, and data analytics.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Business Analysis</h3>
                            <div className="flex flex-wrap gap-2">
                                {analyticSkill.map((tech, key) => (
                                    <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Software Testing</h3>
                            <div className="flex flex-wrap gap-2">
                                {testingSkills.map((tech, key) => (
                                    <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Others</h3>
                            <div className="flex flex-wrap gap-2">
                                {others.map((tech, key) => (
                                    <span key={key} className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all mt-8">
                    <h3 className="text-xl font-bold mb-4">🎓 Education</h3>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>
                            <strong>BSc. in Computer Science & Engineering</strong> - United International University
                            (2021 - 2025)
                        </li>
                    </ul>
                    {/* <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>
                            <strong>Higher Secondary Certificate</strong> - Milestone College
                            (2017 - 2019)
                        </li>
                    </ul> */}
                </div>
            </div>
        </RevealOnScroll>
    </section>
}

export default About;