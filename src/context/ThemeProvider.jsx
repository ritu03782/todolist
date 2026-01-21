import React,{createContext,useContext,useState,useEffect} from 'react'
const ThemeContext=createContext({
  themeMode:"light",
  darkMode:()=>{},
  lightMode:()=>{}
});
export default function ThemeProvider({children}) {
  const [themeMode , setThemeMode]=useState("light");
  const darkMode=()=>{
    setThemeMode("dark")
  }
  const lightMode=()=>{
    setThemeMode("light")
  }

  useEffect(()=>{
  document.querySelector('html').classList.remove("light","dark");
  document.querySelector('html').classList.add(themeMode);
  },[themeMode])
  return (
    <ThemeContext.Provider value={{themeMode,darkMode,lightMode}}>
      {children}
    </ThemeContext.Provider>
  )
}
export const useTheme=()=>{
  return useContext(ThemeContext)
}