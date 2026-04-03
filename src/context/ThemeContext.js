import React, { createContext, useState } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const colors = {
    light: {
      background: '#EFEDE1',
      primary: '#8e9762',
      text: '#000000',
      textInverse: '#FFFFFF',
    },
    dark: {
      background: '#1a1a1a',
      primary: '#6b7c4f',
      text: '#FFFFFF',
      textInverse: '#000000',
    },
  };

  const currentTheme = isDarkMode ? colors.dark : colors.light;

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, colors: currentTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
