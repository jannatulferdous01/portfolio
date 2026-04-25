import RevealOnScroll from "../RevealOnScroll";


const Certifications = () => {
    const certifications = [
        {
            title: "CDIP Certified Software Testing & Quality Assurance",
            issuer: "Center for Development of IT Professionals",
            date: "December 2025",
            credential: "ID: 911243015",
            link: "https://drive.google.com/file/d/1xL0oFzQkxtEKHrb7z6tE-jnvY0vgpAp2/view?usp=sharing",
        },
        {
            title: "Introduction to Software Quality Assurance",
            issuer: "Board Infinity (Coursera)",
            date: "February 2026",
            credential: "ID: SJ81HD55O6Y2",
            link: "https://drive.google.com/file/d/1K5fwH7esT7zr1YRJ0ntGmm6O2Enk9Sh6/view?usp=sharing"
        },
    ];

    return <section id="certifications" className="min-h-screen flex items-center justify-center py-20">
        <RevealOnScroll>
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">Certifications</h2>

                <div className="space-y-4">
                    {certifications.map((cert, index) => (
                        <div key={index} className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-blue-400 mr-10">{cert.title}</h3>
                                    <p className="text-gray-400 font-semibold">{cert.issuer}</p>
                                </div>
                                <span className="text-gray-400 text-sm mt-2 md:mt-0">{cert.date}</span>
                            </div>
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                <p className="text-gray-300">{cert.credential}</p>
                                {cert.link && (
                                    <button
                                        onClick={() => window.open(cert.link, '_blank')}
                                        className="mt-3 md:mt-0 md:ml-4 bg-blue-500 text-white py-2 px-4 rounded font-medium transition hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)]"
                                    >
                                        View Certificate
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </RevealOnScroll>
    </section>
}

export default Certifications;
