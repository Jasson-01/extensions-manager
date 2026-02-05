import { useState } from "react";

export const Header = () => {

  const savedTheme = localStorage.getItem("dark");
  
  if(JSON.parse(savedTheme)){
    document.documentElement.classList.add("dark");
  }
  
  const [isDark, setIsDark] = useState(JSON.parse(savedTheme));

  const handleClick = () => {
    const isDarkChanged = document.documentElement.classList.toggle("dark");
    setIsDark(isDarkChanged);
    localStorage.setItem("dark", isDarkChanged);
  };

  return (
    <div className="bg-Neutral-0 dark:bg-Neutral-800 flex justify-between h-[66px] px-3 py-2 rounded-[10px] items-center mb-6">
      <img src={isDark ? "/assets/images/logo-dark.svg" : "/assets/images/logo.svg"} alt="Logo" />
      <button
        onClick={handleClick}
        className="bg-Neutral-100 size-[50px] grid place-content-center rounded-lg cursor-pointer hover:bg-Neutral-200 dark:bg-Neutral-600 dark:hover:bg-Neutral-700"
      >
        <img src={ isDark ? "/assets/images/icon-sun.svg" : "/assets/images/icon-moon.svg"} alt="Icon button" />
      </button>
    </div>
  );
};
