import { useEffect, useState } from "react";


export type Theme = "light" | "dark" | "system";


const STORAGE_KEY = "pullstickers-theme";


export function useThemeState() {

    const [theme , setTheme] = useState<Theme>(() =>{
        const saved = localStorage.getItem(STORAGE_KEY);
        if(
            saved === "light" ||
            saved === "dark"  ||
            saved === "system"
        ){
            return saved;
        }
        return "system";
    });

    useEffect(() =>{
        const media = window.matchMedia(
            "(prefers-color-scheme : dark)"
        );
        const applyTheme = () =>{
            const isDark = 
                theme === "dark" || (theme === "system" && media.matches);

                document.documentElement.classList.toggle(
                    "dark",
                    isDark
                );};
                applyTheme();
                media.addEventListener("change",applyTheme);
                localStorage.setItem(STORAGE_KEY,theme);
                return () => {
                    media.removeEventListener("change",applyTheme);
                };
        
    },[theme]);

    return {theme, setTheme};
    
}