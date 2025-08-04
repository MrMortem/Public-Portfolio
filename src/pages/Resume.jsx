import { motion } from "framer-motion";

export default function Resume() {
    return (
        <section className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-6 py-12">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-center">Resume</h1>

                {/* Summary */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mb-8"
                >
                    <h2 className="text-2xl font-semibold mb-2">Summary</h2>
                    <p className="text-gray-700 dark:text-gray-300">
                        Software developer with experience in Java, React, and full-stack
                        development. Passionate about clean code, solving problems, and
                        building tools people love to use.
                    </p>
                </motion.div>

                {/* Skills */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{duration: 0.5, delay: 0.4 }}
                    className="mb-8"
                >
                    <h2 className="text-2xl font-semibold mb-2">Skills</h2>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Java, React, HTML/CSS, JavaScript</li>
                        <li>Tailwind CSS, Vite, Git/GitHub</li>
                        <li>Basic Networking, AI Design (Neuroph, UCI Chess AI)</li>
                    </ul>
                </motion.div>

                {/* Experience */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{duration: 0.5, delay: 0.6 }}
                    className="mb-8"
                >
                    <h2 className="text-2xl font-semibold mb-2">Experience</h2>
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-bold">Freelance Developer</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                2020-2022 (part-time)
                            </p>
                            <p>
                                Completed small Java projects, automation tools, and custom
                                Minecraft modding work. Worked with real clients and deadlines.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold">Hobby Projects</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                2018-present
                            </p>
                            <p>
                                Developed various projects in Java and React, including an AI
                                trick-taking card game and a Minecraft cheat client.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Education */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{duration: 0.5, delay: 0.8 }}
                    className="mb-8"
                >
                    <h2 className="text-2xl font-semibold mb-2">Education</h2>
                    <p>
                        <span className="font-bold">
                            AAS in Software Development
                        </span>{" "}
                        - Columbus State Community College
                    </p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5, ease: "easeOut" }}
                    className="mt-12 text-center"
                >
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="/ResumeLite 08.2025.pdf"
                        download
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition-colors duration-300"
                    >
                        Download Resume
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
