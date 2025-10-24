import { useState } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { auth, db } from '../firebase/firebaseConfig.js';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');

    try {
      let userCred;

      if (isSignUp) {
        userCred = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, 'users', userCred.user.uid), {
          role: 'customer',
          email,
        });
      } else {
        userCred = await signInWithEmailAndPassword(auth, email, password);
      }

      const ref = doc(db, 'users', userCred.user.uid);
      let snap = await getDoc(ref);

      if (!snap.exists()) {
        await setDoc(ref, {
          role: 'customer',
          email,
        });
        snap = await getDoc(ref);
      }

      const role = snap.data().role;
      if (role === 'superadmin') navigate('/admin');
      else if (role === 'merchant') navigate('/merchant');
      else navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1E9E0] flex items-center justify-center p-6">
      <div className="bg-white rounded-xl p-10 shadow-lg w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center">
          {isSignUp ? 'Create Account' : 'Welcome Back'}
        </h1>

        {error && <p className="text-red-600 text-center mb-2">{error}</p>}

        <form onSubmit={handleAuth} className="space-y-4">
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="••••••••"
            className="w-full p-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="w-full bg-black text-white py-2 rounded font-semibold hover:bg-gray-800 transition">
            {isSignUp ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          {isSignUp ? 'Already have an account?' : 'Need an account?'}{' '}
          <span
            onClick={() => setIsSignUp(!isSignUp)}
            className="cursor-pointer font-semibold underline"
          >
            {isSignUp ? 'Login' : 'Sign Up'}
          </span>
        </p>
      </div>
    </div>
  );
}
