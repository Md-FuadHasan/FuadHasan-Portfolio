import React, { useState, useEffect } from 'react';
import { db, auth } from '@/src/lib/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, query, orderBy, getDocs, setDoc, onSnapshot } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, Edit3, Save, Briefcase, Cpu, Award, Loader2, GraduationCap, Languages, Database, User, Mail, MailOpen, Sparkles } from 'lucide-react';
import { useTheme } from '../lib/ThemeContext';

// ... inside Admin component before return ...

type CollectionType = 'skills' | 'experience' | 'services' | 'certifications' | 'education' | 'languages' | 'profile' | 'contacts' | 'roles';

export default function Admin() {
  const { theme } = useTheme();
  const [user, loading] = useAuthState(auth);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<CollectionType>('experience');
  const [items, setItems] = useState<any[]>([]);
  const [fetching, setFetching] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<any>({});

  const [status, setStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'contacts'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const count = snapshot.docs.filter(doc => doc.data().read === false).length;
      setUnreadCount(count);
    }, (error) => {
      console.error("Unread contacts listener failed:", error);
    });
    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchItems();
    }
  }, [user, activeTab]);

  const fetchItems = async () => {
    setFetching(true);
    try {
      const sortField = activeTab === 'contacts' ? 'createdAt' : (activeTab === 'experience' ? 'startDate' : (activeTab === 'education' ? 'year' : 'order'));
      const sortDirection = (activeTab === 'skills' || activeTab === 'services' || activeTab === 'languages' || activeTab === 'certifications' || activeTab === 'education' || activeTab === 'roles') ? 'asc' : 'desc';
      const q = query(collection(db, activeTab), orderBy(sortField, sortDirection));
      const snapshot = await getDocs(q);
      setItems(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (error: any) {
      console.error("Fetch failed", error);
      setStatus({ type: 'error', msg: `Sync Failed: ${error.message}` });
    }
    setFetching(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingAction('submitting');
    setStatus(null);
    const { id, ...dataToSave } = formData;
    try {
      if (editingId) {
        await updateDoc(doc(db, activeTab, editingId), dataToSave);
        setStatus({ type: 'success', msg: 'Entry updated successfully' });
      } else {
        // Calculate next order: if we want newest first, we can just give it a higher number
        // or we could use Date.now() if we don't care about gap sizes
        const nextOrder = items.length > 0 ? Math.max(...items.map(i => i.order || 0)) + 1 : 0;
        
        await addDoc(collection(db, activeTab), { 
          ...dataToSave, 
          order: nextOrder,
          createdAt: new Date().toISOString() 
        });
        setStatus({ type: 'success', msg: 'Entry created successfully' });
      }
      setFormData({});
      setEditingId(null);
      fetchItems();
    } catch (error: any) {
      console.error("Submission failed", error);
      setStatus({ type: 'error', msg: `Save Failed: ${error.message}` });
    }
    setLoadingAction(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this entry?')) return;
    setLoadingAction(id);
    try {
      await deleteDoc(doc(db, activeTab, id));
      fetchItems();
    } catch (error) {
      console.error("Deletion failed", error);
    }
    setLoadingAction(null);
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setFormData(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleReadStatus = async (item: any) => {
    try {
      const worksWithRead = item.read !== undefined ? item.read : false;
      await updateDoc(doc(db, 'contacts', item.id), {
        read: !worksWithRead
      });
      // Speculatively update in-memory items too for perfect instantaneous display interaction
      setItems(prev => prev.map(i => i.id === item.id ? { ...i, read: !worksWithRead } : i));
    } catch (error) {
      console.error("Failed to toggle read status:", error);
    }
  };

  const seedData = async () => {
    if (!confirm('This will populate the database with initial resume data. Existing records will be preserved. Proceed?')) return;
    setLoadingAction('seeding');
    try {
      // Experience
      const expRef = collection(db, 'experience');
      const expData = [
        { startDate: "Dec 2024", endDate: "Present", position: "IT Support Technician", company: "Alrai Food Industries", location: "Damma, KSA", description: "Providing critical IT support across enterprise infrastructure.", order: 4 },
        { startDate: "Jan 2023", endDate: "June 2023", position: "Digital Marketing Manager", company: "Global Star Limited", location: "Dhaka, BD", description: "Developed digital marketing strategies.", order: 3 },
        { startDate: "Sept 2018", endDate: "June 2022", position: "Supply Chain Manager", company: "Gulf Logistics Limited (BD)", location: "Dhaka, BD", description: "Monitored logistics and supplies.", order: 2 },
        { startDate: "May 2016", endDate: "April 2018", position: "Digital Marketing Manager", company: "Xtream Markets LTD (IND)", location: "India", description: "Managed SEO/SEM and social media.", order: 1 },
        { startDate: "Feb 2014", endDate: "April 2016", position: "Technical Support Coordinator", company: "Field Nation (BD)", location: "Dhaka, BD", description: "Provided technical support for inquiries.", order: 0 }
      ];
      for (const item of expData) await addDoc(expRef, item);

      // Skills
      const skillsRef = collection(db, 'skills');
      const skillsData = [
        { name: 'Full-Stack Dev', category: 'Tech', level: 'Expert', order: 0 },
        { name: 'Digital Marketing', category: 'Marketing', level: 'Expert', order: 1 },
        { name: 'SEO / SEM', category: 'Marketing', level: 'Expert', order: 2 },
        { name: 'Graphic Design', category: 'Design', level: 'Pro', order: 3 },
        { name: 'IT Support', category: 'Support', level: 'Expert', order: 4 }
      ];
      for (const item of skillsData) await addDoc(skillsRef, item);

      // Education
      const eduRef = collection(db, 'education');
      const eduData = [
        { year: '2013', degree: 'Bachelor of Arts In Marketing', institution: 'American College, Nicosia, Cyprus', order: 1 },
        { year: '2005', degree: 'Higher Secondary Certificate', institution: 'Noakhali Govt College, Bangladesh', order: 0 }
      ];
      for (const item of eduData) await addDoc(eduRef, item);

      // Profile/Hero
      const profileRef = doc(db, 'profile', 'hero');
      await setDoc(profileRef, {
        title: 'Vibe AI Coder + Website Designer.',
        role: 'IT Support Lead',
        company: 'Alrai Food Industries',
        order: 0
      }, { merge: true });

      // Services
      const servicesRef = collection(db, 'services');
      const servicesData = [
        { title: "Web Design", description: "Bespoke high-contrast design systems, interactive parallax layouts, and immersive micro-interactions aligned with premium brand metrics.", icon: "palette", tag: "Design & Creative", order: 0 },
        { title: "Web App Development", description: "Production-ready web applications using React, Next.js or Vite, styled cleanly via Tailwind CSS, and fully synchronized with high-performance SDKs.", icon: "code", tag: "Engineering", order: 1 },
        { title: "Digital Marketing", description: "Advanced search engine optimization, marketing analytics pipelines, high-conversion landing systems, and targeted social media campaigns.", icon: "megaphone", tag: "Growth & Visibility", order: 2 },
        { title: "Computer Servicing", description: "Expert technical diagnostics, hardware upgrades, secure enterprise backups, virus mitigation, server optimization, and network setup.", icon: "wrench", tag: "IT & Hardware", order: 3 }
      ];
      for (const item of servicesData) await addDoc(servicesRef, item);

      // Hero Animated Roles
      const rolesRef = collection(db, 'roles');
      const rolesData = [
        { text: "Frontend Designer", order: 0 },
        { text: "WordPress website designer", order: 1 },
        { text: "Technical Support", order: 2 },
        { text: "Hardware & Software Support", order: 3 },
        { text: "Digital Marketing", order: 4 },
        { text: "Social Media Marketing", order: 5 },
        { text: "IT Inventory Managing", order: 6 },
        { text: "Full Stack Web Development", order: 7 }
      ];
      for (const item of rolesData) await addDoc(rolesRef, item);

      setStatus({ type: 'success', msg: 'Database seeded successfully!' });
      fetchItems();
    } catch (err: any) {
      setStatus({ type: 'error', msg: `Seeding failed: ${err.message}` });
    }
    setLoadingAction(null);
  };

  if (loading || !user) return null;

  return (
    <div className={`flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-6 md:py-8 space-y-6 md:space-y-8 min-h-screen ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
      {/* Header and Seeds row */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 ${theme === 'light' ? 'border-slate-200' : 'border-white/5'}`}>
        <div className="space-y-0.5">
          <p className="text-[9px] font-mono text-purple-500 uppercase tracking-[0.25em] font-semibold">System Dashboard</p>
          <h1 className="text-3xl font-black uppercase tracking-tight">Admin <span className="text-gradient">Center</span></h1>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={seedData}
            disabled={loadingAction === 'seeding'}
            className={`px-4 py-2 rounded-xl text-[10px] font-mono uppercase tracking-widest transition-all flex items-center gap-2 border backdrop-blur-md ${
              theme === 'light' 
                ? 'bg-white/40 border-slate-200 text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:border-transparent hover:shadow-[0_4px_12px_rgba(168,85,247,0.2)]' 
                : 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:border-transparent hover:shadow-[0_4px_20px_rgba(168,85,247,0.35)]'
            }`}
          >
            {loadingAction === 'seeding' ? <Loader2 className="animate-spin" size={12} /> : <Database size={12} />}
            Seed Data
          </button>
          <button 
            onClick={() => auth.signOut()}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all border backdrop-blur-md ${
              theme === 'light' 
                ? 'bg-white/40 border-slate-200 text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-red-500 hover:to-orange-500 hover:border-transparent hover:shadow-[0_4px_12px_rgba(239,68,68,0.2)]' 
                : 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-red-600 hover:to-orange-600 hover:border-transparent hover:shadow-[0_4px_20px_rgba(239,68,68,0.35)]'
            }`}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Tabs list bar */}
      <div className={`flex flex-wrap gap-1.5 p-1.5 rounded-2xl w-full border ${theme === 'light' ? 'bg-slate-50/50 border-slate-200' : 'bg-white/[0.02] border-white/5'}`}>
        <TabButton 
          active={activeTab === 'experience'} 
          onClick={() => setActiveTab('experience')}
          icon={<Briefcase size={14} />}
          label="Experience"
        />
        <TabButton 
          active={activeTab === 'services'} 
          onClick={() => setActiveTab('services')}
          icon={<Sparkles size={14} />}
          label="Services"
        />
        <TabButton 
          active={activeTab === 'skills'} 
          onClick={() => setActiveTab('skills')}
          icon={<Cpu size={14} />}
          label="Skills"
        />
        <TabButton 
          active={activeTab === 'education'} 
          onClick={() => setActiveTab('education')}
          icon={<GraduationCap size={14} />}
          label="Edu"
        />
        <TabButton 
          active={activeTab === 'languages'} 
          onClick={() => setActiveTab('languages')}
          icon={<Languages size={14} />}
          label="Langs"
        />
        <TabButton 
          active={activeTab === 'certifications'} 
          onClick={() => setActiveTab('certifications')}
          icon={<Award size={14} />}
          label="Certs"
        />
        <TabButton 
          active={activeTab === 'profile'} 
          onClick={() => setActiveTab('profile')}
          icon={<User size={14} />}
          label="Profile"
        />
        <TabButton 
          active={activeTab === 'roles'} 
          onClick={() => setActiveTab('roles')}
          icon={<Sparkles size={14} />}
          label="Roles"
        />
        <TabButton 
          active={activeTab === 'contacts'} 
          onClick={() => setActiveTab('contacts')}
          icon={<Mail size={14} />}
          label="Inbox"
          badge={unreadCount}
        />
      </div>

      {/* Form or Info Block */}
      {activeTab === 'contacts' ? (
        <motion.div 
          key="contacts-info"
          initial={{ opacity: 0, scale: 0.99, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={`p-5 rounded-2xl flex flex-col sm:flex-row items-center gap-5 border relative overflow-hidden text-center sm:text-left ${
            theme === 'light' ? 'bg-white border-slate-200' : 'bg-[#0f172a]/60 border-white/5'
          }`}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center justify-center shrink-0">
            <Mail size={22} />
          </div>
          <div className="space-y-0.5">
            <h4 className="text-sm font-bold uppercase tracking-wider">TRANSMISSION FEED INBOX</h4>
            <p className={`text-xs max-w-xl font-mono ${theme === 'light' ? 'text-slate-500' : 'text-gray-400'}`}>
              Below are the secure transmissions of potential clients, collaborators, and recruiters sent from the public Contact Form of your web application. Records are stored in Firestore with real-time sync.
            </p>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          key={activeTab + (editingId || 'new')}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={`p-5 rounded-2xl border ${
            theme === 'light' ? 'bg-white border-slate-200' : 'bg-[#0f172a]/60 border-white/5'
          } space-y-4`}
        >
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
            {editingId ? <Edit3 size={16} className="text-purple-500" /> : <Plus size={16} className="text-purple-500" />}
            {editingId ? 'Edit Entry' : 'New Entry'}
          </h2>

          <AnimatePresence>
            {status && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`p-3 rounded-xl text-[10px] font-bold uppercase tracking-wider ${
                  status.type === 'success' 
                    ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                    : 'bg-red-500/10 text-red-500 border border-red-500/20'
                }`}
              >
                {status.msg}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeTab === 'services' && (
              <>
                <Input label="Service Title" value={formData.title || ''} onChange={v => setFormData({...formData, title: v})} required />
                <Input label="Description" value={formData.description || ''} onChange={v => setFormData({...formData, description: v})} required />
                <div className="space-y-1">
                  <label className={`text-[10px] font-mono uppercase tracking-[0.15em] ${theme === 'light' ? 'text-slate-500 font-bold' : 'text-slate-400'} block`}>Service Icon</label>
                  <select 
                    value={formData.icon || 'sparkles'} 
                    onChange={e => setFormData({...formData, icon: e.target.value})}
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-purple-500/40 outline-none transition-all ${
                      theme === 'light' 
                        ? 'bg-slate-50 border border-slate-200 text-slate-1000' 
                        : 'bg-white/5 border border-white/10 text-white/90'
                    }`}
                  >
                    <option value="palette" className={theme === 'light' ? 'bg-white text-slate-900' : 'bg-[#0f172a] text-white'}>Palette (Web Design)</option>
                    <option value="code" className={theme === 'light' ? 'bg-white text-slate-900' : 'bg-[#0f172a] text-white'}>Code (Web App Development)</option>
                    <option value="megaphone" className={theme === 'light' ? 'bg-white text-slate-900' : 'bg-[#0f172a] text-white'}>Megaphone (Digital Marketing)</option>
                    <option value="wrench" className={theme === 'light' ? 'bg-white text-slate-900' : 'bg-[#0f172a] text-white'}>Wrench (Computer Servicing)</option>
                    <option value="globe" className={theme === 'light' ? 'bg-white text-slate-900' : 'bg-[#0f172a] text-white'}>Globe (General Web / IT Solutions)</option>
                    <option value="sparkles" className={theme === 'light' ? 'bg-white text-slate-900' : 'bg-[#0f172a] text-white'}>Sparkles (Modern Accent)</option>
                  </select>
                </div>
                <Input label="Tag status" value={formData.tag || ''} onChange={v => setFormData({...formData, tag: v})} placeholder="e.g. Design & Creative" />
              </>
            )}

            {activeTab === 'experience' && (
              <>
                <Input label="Company" value={formData.company || ''} onChange={v => setFormData({...formData, company: v})} required />
                <Input label="Position" value={formData.position || ''} onChange={v => setFormData({...formData, position: v})} required />
                <Input label="Location" value={formData.location || ''} onChange={v => setFormData({...formData, location: v})} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Start Date" type="month" value={formData.startDate || ''} onChange={v => setFormData({...formData, startDate: v})} required />
                  <Input label="End Date" value={formData.endDate || ''} onChange={v => setFormData({...formData, endDate: v})} placeholder="e.g. Present" />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className={`text-[10px] font-mono uppercase tracking-[0.15em] ${theme === 'light' ? 'text-slate-500 font-bold' : 'text-slate-400'} block`}>Description</label>
                  <textarea 
                    value={formData.description || ''} 
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    className={`w-full rounded-xl p-3 h-24 text-sm focus:ring-2 focus:ring-purple-500/40 outline-none transition-all ${
                      theme === 'light' 
                        ? 'bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-purple-500' 
                        : 'bg-white/5 border border-white/10 text-white focus:bg-white/10 focus:border-purple-500'
                    }`}
                  />
                </div>
              </>
            )}

            {activeTab === 'skills' && (
              <>
                <Input label="Skill Name" value={formData.name || ''} onChange={v => setFormData({...formData, name: v})} required />
                <Input label="Category" value={formData.category || ''} onChange={v => setFormData({...formData, category: v})} placeholder="e.g. Frontend" required />
                <Input label="Level" value={formData.level || ''} onChange={v => setFormData({...formData, level: v})} placeholder="e.g. Expert" />
              </>
            )}

            {activeTab === 'education' && (
              <>
                <Input label="Institution" value={formData.institution || ''} onChange={v => setFormData({...formData, institution: v})} required />
                <Input label="Degree" value={formData.degree || ''} onChange={v => setFormData({...formData, degree: v})} required />
                <Input label="Year" value={formData.year || ''} onChange={v => setFormData({...formData, year: v})} placeholder="e.g. 2013" required />
              </>
            )}

            {activeTab === 'languages' && (
              <>
                <Input label="Language Name" value={formData.name || ''} onChange={v => setFormData({...formData, name: v})} required />
                <Input label="Proficiency Level" value={formData.level || ''} onChange={v => setFormData({...formData, level: v})} placeholder="e.g. Native" required />
              </>
            )}

            {activeTab === 'certifications' && (
              <>
                <Input label="Title" value={formData.title || ''} onChange={v => setFormData({...formData, title: v})} required />
                <Input label="Issuer" value={formData.issuer || ''} onChange={v => setFormData({...formData, issuer: v})} required />
                <Input label="URL" value={formData.url || ''} onChange={v => setFormData({...formData, url: v})} />
              </>
            )}

            {activeTab === 'profile' && (
              <>
                <Input label="Hero Main Title" value={formData.title || ''} onChange={v => setFormData({...formData, title: v})} placeholder="e.g. Vibe AI Coder + Website Designer." required />
                <Input label="Hero Role Subtitle" value={formData.role || ''} onChange={v => setFormData({...formData, role: v})} placeholder="e.g. IT Support Lead" required />
                <Input label="Hero Company" value={formData.company || ''} onChange={v => setFormData({...formData, company: v})} placeholder="e.g. Alrai Food Industries" required />
              </>
            )}

            {activeTab === 'roles' && (
              <>
                <Input label="Role Text" value={formData.text || ''} onChange={v => setFormData({...formData, text: v})} placeholder="e.g. Full Stack Web Development" required />
                <Input label="Sorting Order" type="number" value={formData.order !== undefined ? String(formData.order) : ''} onChange={v => setFormData({...formData, order: v ? Number(v) : 0})} placeholder="e.g. 0,1,2" required />
              </>
            )}

            <div className={`md:col-span-2 flex justify-end gap-3 pt-4 border-t ${theme === 'light' ? 'border-slate-100' : 'border-white/5'}`}>
              {editingId && (
                <button 
                  type="button"
                  onClick={() => { setEditingId(null); setFormData({}); }}
                  className={`px-5 py-2 rounded-xl text-xs font-bold uppercase transition-colors ${
                    theme === 'light' ? 'text-slate-500 hover:text-slate-800 hover:bg-slate-100' : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  disabled={!!loadingAction}
                >
                  Cancel
                </button>
              )}
              <button 
                type="submit"
                disabled={!!loadingAction}
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2.5 rounded-xl font-bold uppercase text-xs hover:opacity-90 disabled:opacity-50 transition-all shadow-md shadow-purple-500/10"
              >
                {loadingAction === 'submitting' ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                {editingId ? 'Update Entry' : 'Create Entry'}
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* List Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-black uppercase tracking-tight">Database <span className="text-xs font-mono font-normal tracking-widest text-[#a855f7]/80 ml-2">({items.length} records)</span></h2>
        <div className="grid grid-cols-1 gap-3">
          {fetching ? (
            <div className="flex justify-center py-8"><Loader2 className="animate-spin text-purple-500" size={32} /></div>
          ) : (
            <AnimatePresence>
              {items.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={`p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 group border transition-all ${
                    theme === 'light' 
                      ? 'bg-slate-50 hover:bg-slate-100/50 border-slate-200 hover:border-slate-300' 
                      : 'bg-white/[0.01] hover:bg-white/[0.03] border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="space-y-0.5 w-full sm:max-w-[80%]">
                    <p className={`text-[9px] font-mono font-bold uppercase tracking-widest ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                      {activeTab === 'experience' 
                        ? item.company 
                        : activeTab === 'skills' 
                          ? item.category 
                          : activeTab === 'services'
                            ? item.tag || 'Service Offer'
                            : activeTab === 'education' 
                              ? item.institution 
                              : activeTab === 'languages'
                                ? 'Language' 
                                : activeTab === 'profile'
                                  ? 'Hero Section'
                                  : activeTab === 'roles'
                                    ? 'Animated Role'
                                    : activeTab === 'contacts'
                                      ? `From: ${item.email}`
                                      : item.issuer}
                    </p>
                    <h4 className="text-sm font-bold uppercase flex items-center gap-1.5 font-sans tracking-tight">
                      <span className={theme === 'light' ? 'text-slate-900' : 'text-white'}>
                        {activeTab === 'contacts' ? item.subject : (activeTab === 'roles' ? item.text : (item.name || item.position || item.title || item.degree))}
                      </span>
                      {activeTab === 'contacts' && item.read === false && (
                        <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_6px_rgba(168,85,247,0.8)] animate-pulse shrink-0" title="Unread Transmission" />
                      )}
                    </h4>
                    {activeTab === 'contacts' && (
                      <div className={`mt-2 text-xs font-mono p-3 rounded-xl border max-w-2xl ${
                        theme === 'light' ? 'bg-slate-100/80 border-slate-200' : 'bg-white/5 border-white/5'
                      }`}>
                        <p className={`font-sans font-bold mb-1 ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>{item.name}</p>
                        <p className={`whitespace-pre-wrap leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>"{item.message}"</p>
                        <p className={`text-[9px] mt-1.5 ${theme === 'light' ? 'text-slate-400' : 'text-slate-500'}`}>
                          Sent: {item.createdAt ? new Date(item.createdAt).toLocaleString() : 'N/A'}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-1.5 self-end sm:self-center shrink-0">
                    {activeTab === 'contacts' && (
                      <button 
                        onClick={() => toggleReadStatus(item)}
                        className={`p-2 rounded-lg transition-all border ${
                          item.read 
                            ? theme === 'light' 
                              ? 'bg-slate-100 hover:bg-slate-200 text-slate-500 border-slate-200/60' 
                              : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border-white/5' 
                            : 'bg-purple-600/10 text-purple-600 border-purple-500/20 hover:bg-purple-500/20 shadow-sm'
                        }`}
                        title={item.read ? "Mark as Unread" : "Mark as Read"}
                      >
                        {item.read ? <MailOpen size={14} /> : <Mail size={14} />}
                      </button>
                    )}
                    {activeTab !== 'contacts' && (
                      <button 
                        onClick={() => handleEdit(item)}
                        className={`p-2 rounded-lg transition-all border ${
                          theme === 'light' 
                            ? 'bg-white hover:bg-slate-100 text-slate-600 border-slate-200 hover:border-slate-300' 
                            : 'bg-white/5 hover:bg-blue-500/20 hover:text-blue-400 border-white/5'
                        }`}
                      >
                        <Edit3 size={14} />
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className={`p-2 rounded-lg transition-all border ${
                        theme === 'light' 
                          ? 'bg-white hover:bg-red-50 text-slate-600 hover:text-red-600 border-slate-200 hover:border-red-200' 
                          : 'bg-white/5 hover:bg-red-500/20 hover:text-red-400 border-white/5'
                      }`}
                      disabled={loadingAction === item.id}
                    >
                      {loadingAction === item.id ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={14} />}
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
          {!fetching && items.length === 0 && (
            <div className={`text-center py-12 rounded-2xl border border-dashed ${
              theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/10'
            }`}>
              <p className="text-gray-400 text-[10px] font-mono uppercase tracking-[0.25em]">No data records found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


function TabButton({ active, label, icon, onClick, badge }: { active: boolean, label: string, icon: any, onClick: () => void, badge?: number }) {
  const { theme } = useTheme();
  
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase transition-all duration-300 relative border backdrop-blur-md ${
        active 
          ? theme === 'light' 
            ? 'bg-purple-600/10 border-purple-400/40 text-purple-700 shadow-sm shadow-purple-500/5' 
            : 'bg-purple-500/15 border-purple-500/30 text-purple-300'
          : theme === 'light' 
            ? 'bg-slate-200/30 border-slate-200/50 text-slate-500' 
            : 'bg-white/5 border-white/5 text-slate-400'
      } hover:bg-gradient-to-r ${
        theme === 'light'
          ? 'hover:from-purple-600 hover:to-pink-600 hover:text-white hover:border-transparent hover:shadow-[0_4px_12px_rgba(168,85,247,0.15)]'
          : 'hover:from-purple-500 hover:to-pink-500 hover:text-white hover:border-transparent hover:shadow-[0_4px_16px_rgba(168,85,247,0.25)]'
      }`}
    >
      {icon}
      <span>{label}</span>
      {badge !== undefined && badge > 0 && (
        <span className="flex items-center justify-center bg-purple-500 text-white text-[9px] font-mono leading-none rounded-full min-w-[18px] h-[18px] px-1 font-bold shadow-[0_0_8px_rgba(168,85,247,0.4)]">
          {badge}
        </span>
      )}
    </button>
  );
}

function Input({ label, value, onChange, type = "text", placeholder = "", required = false }: { label: string, value: string, onChange: (v: string) => void, type?: string, placeholder?: string, required?: boolean }) {
  const { theme } = useTheme();
  return (
    <div className="space-y-1">
      <label className={`text-[10px] font-mono uppercase tracking-[0.15em] ${theme === 'light' ? 'text-slate-500 font-bold' : 'text-slate-400'} block`}>{label} {required && "*"}</label>
      <input 
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className={`w-full rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-purple-500/40 outline-none transition-all ${
          theme === 'light' 
            ? 'bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-purple-500' 
            : 'bg-white/5 border border-white/10 text-white placeholder:text-slate-600 focus:bg-white/10 focus:border-purple-500'
        }`}
      />
    </div>
  );
}
