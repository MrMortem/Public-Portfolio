import { motion } from "framer-motion";
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <section className="min-h-screen bg-white text-gray-800 dark:bg-gray-900 dark:text-white flex items-center justify-center px-4">
            <div className="max-w-3xl text-center space-y-6">
                <motion.h1
                    className="text-5xl font-bold"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    William Colflesh
                </motion.h1>
                <motion.p
                    className="text-xl leading-relaxed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    I'm a passionate software developer with a strong foundation in Java and a growing love for modern frontend tools like React and Tailwind CSS.
                    I enjoy building user-friendly applications, exploring new technologies, and constantly improving my skills.
                </motion.p>
                <motion.p
                    className="text-lg text-gray-600 dark:text-gray-300"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    Whether it's backend systems or sleek interfaces, I enjoy creating clean, reliable software.
                </motion.p>
                <div className="pt-4">
                    <Link
                        to="/contact"
                        className="inline-block bg-gray-800 text-white px-6 py-3 rounded-md hover:bg-gray-700 transition"
                    >
                        Get in Touch
                    </Link>
                </div>
            </div>
        </section>
    );
}
