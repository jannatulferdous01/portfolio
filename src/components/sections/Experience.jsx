import RevealOnScroll from "../RevealOnScroll";


const Experience = () => {
    const experiences = [
        {
            title: "MIS Operation & Support Intern",
            company: "Ministry of Women & Child Affairs",
            period: "Jan 2026 - Mar 2026",
            highlights: [
                " Managed and supported MIS operations for data collection,payroll management,reporting,system monitoring, and troubleshooting.",
                "Ensured data accuracy through validation and maintained structured databases.",
                " Generated analytical reports to support management decision-making."
            ]
        },
        {
            title: "Business Analyst Intern",
            company: "GAO Tek Inc.",
            period: "June 2025 - September 2025",
            highlights: [
                "Analyzing requirements, workflows, and data to uncover insights and opportunities for improvement",
                "Collaborating with stakeholders to define clear requirements and align business goals with technical solutions",
                "Ensuring efficient delivery of scalable solutions that drive measurable business value"
            ]
        },
        {
            title: "Research Assistant",
            company: "United International University",
            period: "September 2024 - Present",
            highlights: [
                "Collected, cleaned, and analyzed large datasets to draw meaningful conclusions, while conducting literature reviews to stay current with relevant research trends.",
                "Produced structured research reports with precision, breaking down complex problems into measurable components to support evidence-based decision making.",
                "Utilized academic tools like Overleaf (LaTeX) for professional documentation while maintaining high accuracy, and effectively communicated findings through regular collaboration with supervisors and team members."
            ]
        }
    ];

    return <section id="experience" className="min-h-screen flex items-center justify-center py-20">
        <RevealOnScroll>
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">Experience</h2>

                <div className="space-y-4">
                    {experiences.map((exp, index) => (
                        <div key={index} className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2">
                                <div>
                                    <h3 className="text-xl font-bold text-blue-400">{exp.title}</h3>
                                    <p className="text-gray-400 font-semibold">{exp.company}</p>
                                </div>
                                <span className="text-gray-400 text-sm mt-2 md:mt-0">{exp.period}</span>
                            </div>
                            <ul className="list-disc list-inside text-gray-300 space-y-1 ml-2">
                                {exp.highlights.map((highlight, idx) => (
                                    <li key={idx}>{highlight}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </RevealOnScroll>
    </section>
}

export default Experience;
