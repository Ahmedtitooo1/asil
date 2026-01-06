
import * as React from 'react';
import { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login.tsx';
import Dashboard from './components/Dashboard.tsx';
import AdminPanel from './components/AdminPanel.tsx';
import Navbar from './components/Navbar.tsx';
import type { User } from './types.ts';
import { db } from './services/db.ts';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [checkingDb, setCheckingDb] = useState<boolean>(true);

  useEffect(() => {
    const savedUserString = localStorage.getItem('asil_user');
    if (savedUserString) {
      try {
        const parsed = JSON.parse(savedUserString) as User;
        setCurrentUser(parsed);
      } catch (e) {
        localStorage.removeItem('asil_user');
      }
    }

    // التحقق من حالة قاعدة البيانات مع مهلة زمنية لضمان عدم التعليق
    const dbTimeout = setTimeout(() => {
      setCheckingDb(false);
    }, 3000);

    db.checkSchema().then(() => {
      clearTimeout(dbTimeout);
      setCheckingDb(false);
    }).catch(() => {
      clearTimeout(dbTimeout);
      setCheckingDb(false);
    });
  }, []);

  const handleLogin = (user: User): void => {
    setCurrentUser(user);
    localStorage.setItem('asil_user', JSON.stringify(user));
  };

  const handleLogout = (): void => {
    setCurrentUser(null);
    localStorage.removeItem('asil_user');
  };

  const handleUserUpdate = (updatedUser: User): void => {
    setCurrentUser(updatedUser);
    localStorage.setItem('asil_user', JSON.stringify(updatedUser));
  };

  if (checkingDb) {
    return (
      <div className="min-h-screen bg-[#0B1120] flex items-center justify-center">
        <div className="text-center animate-pulse">
          <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-amber-500 font-black tracking-widest">جاري الاتصال بالسحابة الآمنة...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-['Tajawal']">
        {currentUser && <Navbar user={currentUser} onLogout={handleLogout} />}
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route 
              path="/login" 
              element={currentUser ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />} 
            />
            <Route 
              path="/" 
              element={currentUser ? <Dashboard user={currentUser} onUpdateUser={handleUserUpdate} /> : <Navigate to="/login" replace />} 
            />
            <Route 
              path="/admin" 
              element={
                currentUser && (currentUser.role === 'admin' || currentUser.role === 'accountant')
                  ? <AdminPanel currentUser={currentUser} /> 
                  : <Navigate to="/" replace />
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
