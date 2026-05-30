import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { db } from '@/src/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const onSubmit = async (data: ContactFormData) => {
    setStatus('submitting');
    try {
      await addDoc(collection(db, 'contacts'), {
        ...data,
        read: false,
        createdAt: new Date().toISOString(),
      });
      setStatus('success');
      reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error: any) {
      console.error('Submission failed:', error);
      setStatus('error');
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto glass-morphism p-8 sm:p-12 rounded-[40px] border border-white/5 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]" />

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center text-center py-12 space-y-6"
          >
            <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.2)]">
              <CheckCircle2 size={32} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase tracking-tight">Message Received!</h3>
              <p className="text-gray-400 font-mono text-sm max-w-md">
                Systems online. I will review your transmission and get back to you shortly.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 relative z-10"
          >
            {status === 'error' && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl flex items-center gap-3 text-sm font-mono uppercase tracking-wider">
                <AlertCircle size={18} className="shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 block">
                  Name *
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className={`w-full bg-white/5 border rounded-2xl px-6 py-4 outline-none transition-all placeholder:text-gray-700 font-mono text-sm text-white ${
                    errors.name ? 'border-red-500/50 focus:ring-2 focus:ring-red-500' : 'border-white/10 focus:ring-2 focus:ring-purple-500'
                  }`}
                  {...register('name', {
                    required: 'Name is required',
                    maxLength: { value: 100, message: 'Max 100 characters' },
                  })}
                />
                {errors.name && (
                  <p className="text-[10px] text-red-400 font-mono uppercase tracking-wider leading-none">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 block">
                  Email *
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className={`w-full bg-white/5 border rounded-2xl px-6 py-4 outline-none transition-all placeholder:text-gray-700 font-mono text-sm text-white ${
                    errors.email ? 'border-red-500/50 focus:ring-2 focus:ring-red-500' : 'border-white/10 focus:ring-2 focus:ring-purple-500'
                  }`}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                    maxLength: { value: 100, message: 'Max 100 characters' },
                  })}
                />
                {errors.email && (
                  <p className="text-[10px] text-red-400 font-mono uppercase tracking-wider leading-none">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            {/* Subject Field */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 block">
                Subject *
              </label>
              <input
                type="text"
                placeholder="Collaboration Idea"
                className={`w-full bg-white/5 border rounded-2xl px-6 py-4 outline-none transition-all placeholder:text-gray-700 font-mono text-sm text-white ${
                  errors.subject ? 'border-red-500/50 focus:ring-2 focus:ring-red-500' : 'border-white/10 focus:ring-2 focus:ring-purple-500'
                }`}
                {...register('subject', {
                  required: 'Subject is required',
                  maxLength: { value: 200, message: 'Max 200 characters' },
                })}
              />
              {errors.subject && (
                <p className="text-[10px] text-red-400 font-mono uppercase tracking-wider leading-none">
                  {errors.subject.message}
                </p>
              )}
            </div>

            {/* Message Field */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 block">
                Message *
              </label>
              <textarea
                rows={5}
                placeholder="Your detailed message..."
                className={`w-full bg-white/5 border rounded-2xl p-6 outline-none transition-all placeholder:text-gray-700 font-mono text-sm text-white h-32 resize-none ${
                  errors.message ? 'border-red-500/50 focus:ring-2 focus:ring-red-500' : 'border-white/10 focus:ring-2 focus:ring-purple-500'
                }`}
                {...register('message', {
                  required: 'Message is required',
                  maxLength: { value: 2000, message: 'Max 2000 characters' },
                })}
              />
              {errors.message && (
                <p className="text-[10px] text-red-400 font-mono uppercase tracking-wider leading-none">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 text-white rounded-2xl py-4 font-bold uppercase text-[11px] tracking-[0.2em] shadow-lg shadow-purple-500/10 hover:shadow-purple-500/20 hover:opacity-95 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="animate-spin" size={16} />
                  <span>Transmitting...</span>
                </>
              ) : (
                <>
                  <Send size={16} />
                  <span>Transmit Message</span>
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
