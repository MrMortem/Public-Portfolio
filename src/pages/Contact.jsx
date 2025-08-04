import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

export default function Contact() {
    return (
        <section className="min-h-screen px-6 py-12 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="max-w-xl mx-auto text-center"
            >
                <h1 className="text-4xl font-bold mb-4">Let's Connect</h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
                    Whether you want to collaborate, ask a question, or just say hi - I'm always happy to chat.
                </p>

                <div className="flex justify-center gap-8 mb-12">
                    <motion.a
                        whileHover={{ scale: 1.1 }}
                        href="mailto:wtcolflesh.portfolio@email.com"
                        aria-label="Email"
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 transition"
                    >
                        <Mail size={32} />
                    </motion.a>

                    <motion.a
                        whileHover={{ scale: 1.1 }}
                        href="https://github.com/MrMortem"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="text-gray-800 dark:text-gray-200 hover:text-gray-500 dark:hover:text-gray-400 transition"
                    >
                        <Github size={32} />
                    </motion.a>

                    <motion.a
                        whileHover={{ scale: 1.1 }}
                        href="https://www.linkedin.com/in/william-colflesh-2465b127a/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100 transition"
                    >
                        <Linkedin size={32} />
                    </motion.a>
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Prefer email? <a href="mailto:your@email.com" className="underline">Send me a message</a>
                </p>
            </motion.div>
        </section>
    );
}
