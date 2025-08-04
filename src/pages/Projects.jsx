import { motion } from "framer-motion";

const projects = [
    {
        title: "Java Bezier Curve",
        description: "Render and place points to create a custom Bezier Curve",
        link: "https://github.com/MrMortem/BezierCurve",
    },
    {
        title: "React Portfolio",
        description: "This portfolio site! Built with React, Tailwind, and Vite to showcase my work.",
        link: "https://github.com/MrMortem/Portfolio",
    },
    {
        title: "Minecraft Mod",
        description: "A Minecraft mod that adds client-side UI improvements and multiplayer tools.",
        link: "",
    },

];

export default function Projects() {
    return (
        <section className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-white px-4 py-12">
            <div className="max-w-6xl mx-auto">
                <motion.h1
                    className="text-4xl font-bold mb-8 text-center"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    My Projects
                </motion.h1>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 min-h-300px">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 0 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.3, duration: 0.8, ease: "easeOut" }}
                            className="bg-gray-100 dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition"
                        >
                            <h2 className="text-2xl font-semibold mb-2">{project.title}</h2>
                            <p className="text-gray-700 dark:text-gray-300 mb-4">
                                {project.description}
                            </p>
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block text-blue-600 dark:text-blue-400 hover:underline"
                            >
                                View on GitHub →
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
