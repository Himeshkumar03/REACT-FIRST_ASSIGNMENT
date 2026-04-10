import React, { useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { Mail, Lock, User as UserIcon, Store } from 'lucide-react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('user'); // 'user' or 'store'
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useSelector(state => state.user);

  // If user is already authenticated and visits /login, redirect
  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === 'admin') navigate('/admin');
      else if (currentUser.role === 'store') navigate('/store');
      else navigate('/');
    }
  }, [currentUser, navigate]);

  const handleRouteRedirect = (role) => {
    if (role === 'admin') navigate('/admin');
    else if (role === 'store') navigate('/store');
    else navigate('/');
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    let finalRole = selectedRole;
    
    // Hardcoded override for special admin email
    if (email.toLowerCase() === 'admin@techshop.com') {
      finalRole = 'admin';
    }

    try {
      if (isLogin) {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
        const role = userDoc.exists() ? (userDoc.data().role || 'user') : 'user';
        toast.success("Welcome back!", { theme: "dark" });
        handleRouteRedirect(role);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, 'users', userCredential.user.uid), {
          email,
          role: finalRole,
          createdAt: new Date().toISOString()
        });
        toast.success("Account created successfully!", { theme: "dark" });
        handleRouteRedirect(finalRole);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      
      let finalRole = 'user'; // default google signup
      if (userCredential.user.email?.toLowerCase() === 'admin@techshop.com') {
          finalRole = 'admin';
      }
      
      const userDocRef = doc(db, 'users', userCredential.user.uid);
      const userDoc = await getDoc(userDocRef);
      
      if (!userDoc.exists()) {
        await setDoc(userDocRef, {
          email: userCredential.user.email,
          role: finalRole,
          createdAt: new Date().toISOString()
        });
      } else {
        finalRole = userDoc.data().role || 'user';
      }
      
      toast.success("Signed in with Google!", { theme: "dark" });
      handleRouteRedirect(finalRole);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 bg-gray-50 py-12">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 max-w-md w-full relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        
        <div className="text-center mb-10 mt-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-50 mb-6 shadow-inner">
            <UserIcon size={36} className="text-indigo-600" />
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-gray-500 mt-3 font-medium">
            {isLogin ? 'Enter your details to access your dashboard.' : 'Join us to access the platform.'}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          
          {/* Role Selector ONLY shown on Sign UP */}
          {!isLogin && (
            <div className="grid grid-cols-2 gap-4 pb-2">
              <label className={`cursor-pointer border-2 rounded-2xl flex flex-col items-center p-4 transition-all ${selectedRole === 'user' ? 'border-indigo-600 bg-indigo-50 shadow-sm' : 'border-gray-100 hover:border-gray-200 bg-white'}`}>
                <input type="radio" className="sr-only" name="role" value="user" checked={selectedRole === 'user'} onChange={(e) => setSelectedRole(e.target.value)} />
                <UserIcon size={24} className={`mb-2 ${selectedRole === 'user' ? 'text-indigo-600' : 'text-gray-400'}`} />
                <span className={`font-bold text-sm ${selectedRole === 'user' ? 'text-indigo-900' : 'text-gray-500'}`}>Customer</span>
              </label>
              
              <label className={`cursor-pointer border-2 rounded-2xl flex flex-col items-center p-4 transition-all ${selectedRole === 'store' ? 'border-indigo-600 bg-indigo-50 shadow-sm' : 'border-gray-100 hover:border-gray-200 bg-white'}`}>
                <input type="radio" className="sr-only" name="role" value="store" checked={selectedRole === 'store'} onChange={(e) => setSelectedRole(e.target.value)} />
                <Store size={24} className={`mb-2 ${selectedRole === 'store' ? 'text-indigo-600' : 'text-gray-400'}`} />
                <span className={`font-bold text-sm ${selectedRole === 'store' ? 'text-indigo-900' : 'text-gray-500'}`}>Store Keeper</span>
              </label>
            </div>
          )}

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Mail size={20} className="text-gray-400" />
            </div>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-medium"
              placeholder="Email address"
            />
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Lock size={20} className="text-gray-400" />
            </div>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-medium"
              placeholder="Password"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gray-900 hover:bg-indigo-600 text-white font-bold py-4 px-4 rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_15px_30px_rgba(79,70,229,0.3)] transition-all duration-300 disabled:opacity-70 flex justify-center items-center"
          >
            {loading ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : (isLogin ? 'Sign In' : 'Sign Up')}
          </button>
        </form>

        <div className="mt-8 mb-8 flex items-center">
          <div className="flex-1 border-t border-gray-100"></div>
          <span className="px-4 text-xs text-gray-400 font-bold tracking-wider">OR</span>
          <div className="flex-1 border-t border-gray-100"></div>
        </div>

        <button 
          onClick={handleGoogleSignIn}
          type="button"
          className="w-full bg-white border-2 border-gray-100 text-gray-700 hover:border-gray-300 hover:bg-gray-50 font-bold py-4 px-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>

        <p className="mt-10 text-center text-gray-500 font-medium">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
          >
            {isLogin ? 'Create one now' : 'Log in here'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
