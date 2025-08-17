import React, { createContext, useContext, useEffect, useState } from 'react';

// إنشاء Context للثيم
const ThemeContext = createContext();

// Hook مخصص لاستخدام الثيم
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme يجب استخدامه داخل ThemeProvider');
  }
  return context;
};

// Provider للثيم
export const ThemeProvider = ({ children }) => {
  // حالة الثيم (دارك أو لايت)
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // حالة التحميل
  const [isLoading, setIsLoading] = useState(true);

  // دالة للتعرف التلقائي على إعدادات Windows
  const detectWindowsTheme = () => {
    // التحقق من وجود media query للدارك مود
    if (window.matchMedia) {
      const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      // تعيين الثيم بناءً على إعدادات Windows
      setIsDarkMode(darkModeQuery.matches);
      
      // الاستماع للتغييرات في إعدادات Windows
      const handleChange = (e) => {
        setIsDarkMode(e.matches);
        // تطبيق الثيم فوراً عند تغيير إعدادات Windows
        applyTheme(e.matches);
      };
      
      darkModeQuery.addEventListener('change', handleChange);
      
      // تنظيف المستمع عند إلغاء المكون
      return () => darkModeQuery.removeEventListener('change', handleChange);
    }
  };

  // تطبيق الثيم على HTML
  const applyTheme = (dark) => {
    const html = document.documentElement;
    if (dark) {
      html.classList.add('dark-mode');
      html.setAttribute('data-theme', 'dark');
    } else {
      html.classList.remove('dark-mode');
      html.setAttribute('data-theme', 'light');
    }
  };

  useEffect(() => {
    // اكتشاف إعدادات Windows مباشرة
    detectWindowsTheme();
    setIsLoading(false);
  }, []);

  // تطبيق الثيم عند تغييره
  useEffect(() => {
    if (!isLoading) {
      applyTheme(isDarkMode);
    }
  }, [isDarkMode, isLoading]);

  // القيم المقدمة من Context
  const value = {
    isDarkMode,
    isLoading
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
