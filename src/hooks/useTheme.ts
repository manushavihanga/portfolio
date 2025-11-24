import { useEffect, useState } from "react";


export const useTheme = () => {
const [theme, setTheme] = useState("light");


useEffect(() => {
const root = window.document.documentElement;
root.classList.remove(theme === "light" ? "dark" : "light");
root.classList.add(theme);
}, [theme]);


return { theme, setTheme };
};