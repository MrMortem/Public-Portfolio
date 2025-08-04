import { useEffect, useState } from "react";

export default function ThemeToggle() {
    const [dark, setDark] = useState(true); // default to dark

    useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
    }, [dark]);

    return (
        <button
            onClick={() => setDark(!dark)}
            className="text-sm px-4 py-2 rounded bg-gray-700 text-white dark:bg-gray-300 dark:text-black transition"
        >
            {dark ? "Light Mode" : "Dark Mode"}
        </button>
    );
}
