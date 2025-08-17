import React from 'react';
import { useTheme } from '../../contexet/ThemeContext';

function ThemeTest() {
  const { isDarkMode, isLoading } = useTheme();

  if (isLoading) {
    return (
      <div className="theme-test-loading">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">جاري التحميل...</span>
        </div>
        <p className="mt-2">جاري اكتشاف إعدادات Windows...</p>
      </div>
    );
  }

  return (
    <div className="theme-test-container p-3 border rounded">
      <h5>حالة الثيم الحالية</h5>
      <div className="theme-status">
        <p>
          <strong>الوضع الحالي:</strong> 
          <span className={`badge ms-2 ${isDarkMode ? 'bg-dark' : 'bg-light text-dark'}`}>
            {isDarkMode ? '🌙 الوضع الداكن' : '☀️ الوضع الفاتح'}
          </span>
        </p>
        <p>
          <strong>مصدر الثيم:</strong> 
          <span className="text-success">إعدادات Windows</span>
        </p>
        <p>
          <strong>الحالة:</strong> 
          <span className="text-success">متزامن تلقائياً</span>
        </p>
      </div>
      
      <div className="theme-info mt-3">
        <small className="text-muted">
          💡 لتغيير الثيم، اذهب إلى: 
          <br />
          <strong>Settings → Personalization → Colors → Choose your mode</strong>
        </small>
      </div>
    </div>
  );
}

export default ThemeTest;
