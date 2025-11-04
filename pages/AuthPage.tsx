import React, { useState } from 'react';
import { User } from '../types';

interface AuthPageProps {
  onLogin: (user: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleToggleView = (view: 'login' | 'signup') => {
    setIsLoginView(view === 'login');
    setName('');
    setEmail('');
    setPassword('');
    setFeedback('');
    setIsSubmitting(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback('');

    if (isLoginView) {
      setFeedback('Signing in...');
      setTimeout(() => {
        const user: User = { name: 'Amaan Shaikh', email };
        onLogin(user);
      }, 1500);
    } else {
      setFeedback('Creating your account...');
      setTimeout(() => {
        const newUser: User = { name, email };
        setFeedback('Account created! Logging you in...');
        setTimeout(() => {
          onLogin(newUser);
        }, 1500);
      }, 2000);
    }
  };

  return (
    <div className="relative flex flex-col min-h-screen items-center justify-center bg-gradient-to-br from-[#4c1d95] via-[#5b21b6] to-[#6d28d9] text-white overflow-hidden p-4">
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute -bottom-20 -right-4 w-96 h-96 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute -top-20 -right-4 w-80 h-80 bg-violet-600 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 bg-surface rounded-2xl shadow-2xl p-8 sm:p-10 w-full max-w-md">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-on-surface">TaskFlow AI</h1>
            <p className="text-on-surface-secondary mt-2">
                {isLoginView ? 'Welcome back!' : 'Create your account'}
            </p>
        </div>

        <div className="bg-gray-100 p-1 rounded-lg grid grid-cols-2 gap-1 mb-8">
            <button
                onClick={() => handleToggleView('login')}
                className={`w-full py-2.5 rounded-md text-sm font-semibold transition-colors duration-300 ${isLoginView ? 'bg-surface shadow' : 'text-on-surface-secondary hover:bg-gray-200'}`}
            >
                Login
            </button>
            <button
                onClick={() => handleToggleView('signup')}
                className={`w-full py-2.5 rounded-md text-sm font-semibold transition-colors duration-300 ${!isLoginView ? 'bg-surface shadow' : 'text-on-surface-secondary hover:bg-gray-200'}`}
            >
                Sign Up
            </button>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {!isLoginView && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-on-surface-secondary mb-1">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="appearance-none block w-full px-4 py-3 border border-stroke rounded-lg placeholder-gray-500 text-on-surface focus:outline-none focus:ring-2 focus:ring-brand-purple sm:text-sm"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isSubmitting}
              />
            </div>
          )}
          <div>
            <label htmlFor="email-address" className="block text-sm font-medium text-on-surface-secondary mb-1">Email</label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="appearance-none block w-full px-4 py-3 border border-stroke rounded-lg placeholder-gray-500 text-on-surface focus:outline-none focus:ring-2 focus:ring-brand-purple sm:text-sm"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-on-surface-secondary mb-1">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="appearance-none block w-full px-4 py-3 border border-stroke rounded-lg placeholder-gray-500 text-on-surface focus:outline-none focus:ring-2 focus:ring-brand-purple sm:text-sm"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div>
             {feedback && (
                <p className="text-center text-sm text-on-surface-secondary mb-4">{feedback}</p>
             )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-brand-dark hover:bg-brand-dark-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-dark disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 ease-in-out"
            >
              {isSubmitting ? (
                 <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (isLoginView ? 'Login' : 'Sign Up')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
