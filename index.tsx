
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

// محاولة تحديث حالة التحميل في الواجهة الخارجية
try {
  if ((window as any).setLoadingStatus) {
    (window as any).setLoadingStatus("جاري تحضير واجهة المستخدم...");
  }
} catch (e) {}

const rootElement = document.getElementById('root');

if (rootElement) {
  try {
    const root = createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    
    // إخفاء شاشة التحميل فور بدء المعالجة
    setTimeout(() => {
      const loader = document.getElementById('loading-screen');
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
      }
    }, 500);
    
    console.log("🚀 Asil Al-Haiba Engine Initialized Successfully.");
  } catch (err: any) {
    console.error("Critical Runtime Error:", err);
    alert("حدث خطأ أثناء تشغيل النظام: " + (err.message || "خطأ مجهول"));
  }
}
