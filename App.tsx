
import React, { useState, useEffect, useMemo } from 'react';
import TrainerDashboard from './components/TrainerDashboard';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import { Session, User, Payment } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);

  // Initialize data
  useEffect(() => {
    const savedUsers = localStorage.getItem('trainer_users');
    const savedSessions = localStorage.getItem('trainer_sessions_v3');
    const savedPayments = localStorage.getItem('trainer_payments');

    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      // Default admin
      const defaultAdmin: User = { id: 'admin-1', username: 'admin', password: 'password', role: 'admin', displayName: 'System Admin' };
      setUsers([defaultAdmin]);
      localStorage.setItem('trainer_users', JSON.stringify([defaultAdmin]));
    }

    if (savedSessions) setSessions(JSON.parse(savedSessions));
    if (savedPayments) setPayments(JSON.parse(savedPayments));
    
    const savedAuth = sessionStorage.getItem('trainer_auth');
    if (savedAuth) setCurrentUser(JSON.parse(savedAuth));
  }, []);

  // Sync with Local Storage
  useEffect(() => {
    localStorage.setItem('trainer_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('trainer_sessions_v3', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('trainer_payments', JSON.stringify(payments));
  }, [payments]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    sessionStorage.setItem('trainer_auth', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('trainer_auth');
  };

  // User Management
  const addTrainer = (trainer: User) => {
    setUsers(prev => [...prev, trainer]);
  };

  // Session Actions
  const addSession = (session: Session) => {
    setSessions(prev => [{ ...session, status: 'pending' }, ...prev]);
  };

  const approveSession = (id: string) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, status: 'approved' } : s));
  };

  const deleteSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
  };

  // Payment Actions
  const recordPayment = (payment: Payment) => {
    setPayments(prev => [payment, ...prev]);
  };

  const confirmPaymentReceipt = (paymentId: string) => {
    setPayments(prev => prev.map(p => p.id === paymentId ? { ...p, status: 'received' } : p));
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} users={users} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${currentUser.role === 'admin' ? 'bg-indigo-600' : 'bg-orange-600'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">
              TrainerCharge <span className={currentUser.role === 'admin' ? 'text-indigo-600' : 'text-orange-600'}>INR</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Role: {currentUser.role}</div>
              <div className="text-sm font-bold text-slate-700">{currentUser.displayName}</div>
            </div>
            <button 
              onClick={handleLogout}
              className="text-sm font-bold text-red-500 hover:text-red-700 transition-colors bg-red-50 px-3 py-1.5 rounded-lg border border-red-100"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentUser.role === 'admin' ? (
          <AdminDashboard 
            users={users} 
            sessions={sessions} 
            payments={payments}
            onAddTrainer={addTrainer}
            onApproveSession={approveSession}
            onDeleteSession={deleteSession}
            onRecordPayment={recordPayment}
          />
        ) : (
          <TrainerDashboard 
            currentUser={currentUser}
            sessions={sessions.filter(s => s.trainerId === currentUser.id)} 
            payments={payments.filter(p => p.trainerId === currentUser.id)}
            onAddSession={addSession} 
            onDeleteSession={deleteSession} 
            onConfirmPayment={confirmPaymentReceipt}
          />
        )}
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-slate-200 text-center text-slate-500 text-xs">
        <p>&copy; {new Date().getFullYear()} TrainerCharge INR. Role-based Billing Management.</p>
      </footer>
    </div>
  );
};

export default App;
