import React, { useState, useEffect } from 'react';
import { db, auth } from '@/src/lib/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, query, orderBy, getDocs } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, Edit3, Save, Briefcase, Cpu, Award, Loader2, GraduationCap, Languages, Database } from 'lucide-react';

// ... inside Admin component before return ...

type CollectionType = 'skills' | 'experience' | 'certifications' | 'education' | 'languages';

export default function Admin() {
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

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchItems();
    }
  }, [user, activeTab]);

  const fetchItems = async () => {
    setFetching(true);
    try {
      const sortField = activeTab === 'experience' ? 'startDate' : (activeTab === 'education' ? 'year' : 'order');
      const q = query(collection(db, activeTab), orderBy(sortField, 'desc'));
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

      setStatus({ type: 'success', msg: 'Database seeded successfully!' });
      fetchItems();
    } catch (err: any) {
      setStatus({ type: 'error', msg: `Seeding failed: ${err.message}` });
    }
    setLoadingAction(null);
  };

  if (loading || !user) return null;

  return (
    <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-12 space-y-12">
      <div className="flex items-center justify-between">
        <h1 className="text-5xl font-black uppercase tracking-tighter">Command <span className="text-gradient">Center</span></h1>
        <div className="flex items-center gap-4">
          <button 
            onClick={seedData}
            disabled={loadingAction === 'seeding'}
            className="px-6 py-2 glass-morphism rounded-full text-[10px] font-mono uppercase tracking-widest text-slate-400 hover:text-purple-400 hover:bg-purple-500/10 transition-all flex items-center gap-3 border border-white/5"
          >
            {loadingAction === 'seeding' ? <Loader2 className="animate-spin" size={14} /> : <Database size={14} />}
            Seed Data
          </button>
          <button 
            onClick={() => auth.signOut()}
            className="px-6 py-2 glass-morphism rounded-full text-xs font-bold uppercase hover:bg-red-500/10 hover:text-red-400 transition-all border border-white/5"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 p-2 glass-morphism rounded-3xl w-fit">
        <TabButton 
          active={activeTab === 'experience'} 
          onClick={() => setActiveTab('experience')}
          icon={<Briefcase size={18} />}
          label="Experience"
        />
        <TabButton 
          active={activeTab === 'skills'} 
          onClick={() => setActiveTab('skills')}
          icon={<Cpu size={18} />}
          label="Skills"
        />
        <TabButton 
          active={activeTab === 'education'} 
          onClick={() => setActiveTab('education')}
          icon={<GraduationCap size={18} />}
          label="Edu"
        />
        <TabButton 
          active={activeTab === 'languages'} 
          onClick={() => setActiveTab('languages')}
          icon={<Languages size={18} />}
          label="Langs"
        />
        <TabButton 
          active={activeTab === 'certifications'} 
          onClick={() => setActiveTab('certifications')}
          icon={<Award size={18} />}
          label="Certs"
        />
      </div>

      {/* Form Section */}
      <motion.div 
        key={activeTab + (editingId || 'new')}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-morphism p-8 rounded-[40px] space-y-6"
      >
        <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-3">
          {editingId ? <Edit3 size={24} /> : <Plus size={24} />}
          {editingId ? 'Edit Entry' : 'New Entry'}
        </h2>

        <AnimatePresence>
          {status && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`p-4 rounded-2xl text-xs font-bold uppercase tracking-widest ${status.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}
            >
              {status.msg}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeTab === 'experience' && (
            <>
              <Input label="Company" value={formData.company || ''} onChange={v => setFormData({...formData, company: v})} required />
              <Input label="Position" value={formData.position || ''} onChange={v => setFormData({...formData, position: v})} required />
              <Input label="Location" value={formData.location || ''} onChange={v => setFormData({...formData, location: v})} />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Start Date" type="month" value={formData.startDate || ''} onChange={v => setFormData({...formData, startDate: v})} required />
                <Input label="End Date" value={formData.endDate || ''} onChange={v => setFormData({...formData, endDate: v})} placeholder="e.g. Present" />
              </div>
              <div className="md:col-span-2">
                <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 block mb-2">Description</label>
                <textarea 
                  value={formData.description || ''} 
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-2 focus:ring-purple-500 outline-none h-32"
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

          <div className="md:col-span-2 flex justify-end gap-4 pt-4 border-t border-white/5">
            {editingId && (
              <button 
                type="button"
                onClick={() => { setEditingId(null); setFormData({}); }}
                className="px-8 py-3 rounded-2xl text-gray-400 hover:text-white transition-colors"
                disabled={!!loadingAction}
              >
                Cancel
              </button>
            )}
            <button 
              type="submit"
              disabled={!!loadingAction}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 px-10 py-4 rounded-2xl font-bold uppercase text-sm hover:opacity-90 disabled:opacity-50 transition-all"
            >
              {loadingAction === 'submitting' ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
              {editingId ? 'Update Entry' : 'Create Entry'}
            </button>
          </div>
        </form>
      </motion.div>

      {/* List Section */}
      <div className="space-y-6">
        <h2 className="text-3xl font-black uppercase">Database</h2>
        <div className="grid grid-cols-1 gap-4">
          {fetching ? (
            <div className="flex justify-center py-12"><Loader2 className="animate-spin text-purple-500" size={48} /></div>
          ) : (
            <AnimatePresence>
              {items.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-morphism p-6 rounded-[32px] flex items-center justify-between group"
                >
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">
                      {activeTab === 'experience' 
                        ? item.company 
                        : activeTab === 'skills' 
                          ? item.category 
                          : activeTab === 'education' 
                            ? item.institution 
                            : activeTab === 'languages'
                              ? 'Language' 
                              : item.issuer}
                    </p>
                    <h4 className="text-xl font-bold uppercase">{item.name || item.position || item.title || item.degree}</h4>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleEdit(item)}
                      className="p-3 bg-white/5 rounded-xl hover:bg-blue-500/20 hover:text-blue-400 transition-all"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="p-3 bg-white/5 rounded-xl hover:bg-red-500/20 hover:text-red-400 transition-all disabled:opacity-50"
                      disabled={loadingAction === item.id}
                    >
                      {loadingAction === item.id ? <Loader2 className="animate-spin" size={18} /> : <Trash2 size={18} />}
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
          {!fetching && items.length === 0 && (
            <div className="text-center py-20 bg-white/5 rounded-[40px] border border-dashed border-white/10">
              <p className="text-gray-500 font-mono uppercase tracking-[0.3em]">No data records found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


function TabButton({ active, label, icon, onClick }: { active: boolean, label: string, icon: any, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold uppercase transition-all ${active ? 'bg-white text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
    >
      {icon}
      {label}
    </button>
  );
}

function Input({ label, value, onChange, type = "text", placeholder = "", required = false }: { label: string, value: string, onChange: (v: string) => void, type?: string, placeholder?: string, required?: boolean }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 block">{label} {required && "*"}</label>
      <input 
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-700"
      />
    </div>
  );
}
