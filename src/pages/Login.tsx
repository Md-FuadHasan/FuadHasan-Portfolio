import React, { useEffect, useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useNavigate } from 'react-router-dom';
import { auth, googleProvider } from '@/src/lib/firebase';
import { signInWithPopup } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Loader2 } from 'lucide-react';

export default function Login() {
  const [user, loading] = useAuthState(auth);
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/admin');
    }
  }, [user, navigate]);

  const handleGoogleLogin = async () => {
    setError(null);
    setProcessing(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      setError(err.message || "Gmail login failed");
    }
    setProcessing(false);
  };

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <Loader2 className="animate-spin text-blue-500" size={48} />
    </div>
  );

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-24">
      <motion.div 
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="glass-morphism p-10 rounded-[40px] max-w-sm w-full space-y-10"
      >
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-[24px] mx-auto flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
            <ShieldCheck size={40} />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-black uppercase tracking-tighter">Command <span className="text-gradient">Gate</span></h1>
            <p className="text-slate-500 text-xs font-mono uppercase tracking-widest italic">Authorization Required</p>
          </div>
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-red-400 text-[10px] uppercase font-bold tracking-widest text-center"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            onClick={handleGoogleLogin}
            disabled={processing}
            className="w-full h-16 bg-white text-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-2xl shadow-white/5"
          >
            {processing ? (
              <Loader2 className="animate-spin" size={24} />
            ) : (
              <>
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" referrerPolicy="no-referrer" />
                Gmail
              </>
            )}
          </button>
        </div>

        <div className="flex flex-col items-center gap-6">
          <p className="text-[10px] text-slate-600 uppercase tracking-[0.2em] leading-relaxed text-center italic">
            This entry point is restricted to the platform architect. <br />
            Access is managed via cloud identity protocols.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
