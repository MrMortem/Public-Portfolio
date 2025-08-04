import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    return (
        <nav className="bg-gray-900 text-white dark:bg-white dark:text-black p-4">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold">My Portfolio</h1>
                <div className="flex gap-4 items-center">
                    <Link to="/" className="hover:underline">Home</Link>
                    <Link to="/projects" className="hover:underline">Projects</Link>
                    <Link to="/resume" className="hover:underline">Resume</Link>
                    <Link to="/contact" className="hover:underline">Contact</Link>
                    <ThemeToggle />
                </div>
            </div>
        </nav>
    );
}
