import React, { useState } from 'react';
import { Search, Filter, Plus, Download, Sparkles, Zap } from 'lucide-react';
import { Contact } from '../types';
import { Button } from '../components/ui/Button';
import { ContactTable } from '../components/ContactTable';
import { NewContactModal } from '../components/NewContactModal';

const MOCK_CONTACTS: Contact[] = [
  { id: '1', name: 'Alice Freeman', email: 'alice@techcorp.com', company: 'TechCorp', role: 'CTO', score: 92, tags: ['VIP', 'Decision Maker'], status: 'active', lastActive: '2h ago' },
  { id: '2', name: 'Bob Smith', email: 'bob@design.co', company: 'DesignCo', role: 'Product Designer', score: 45, tags: ['Lead', 'UX'], status: 'lead', lastActive: '1d ago' },
  { id: '3', name: 'Charlie Davis', email: 'charlie@web.inc', company: 'WebInc', role: 'Senior Dev', score: 78, tags: ['Customer', 'SaaS'], status: 'active', lastActive: '5m ago' },
  { id: '4', name: 'Diana Prince', email: 'diana@hero.org', company: 'Justice League', role: 'Director', score: 65, tags: ['New', 'Q4'], status: 'inactive', lastActive: '1w ago' },
  { id: '5', name: 'Evan Wright', email: 'evan@daily.com', company: 'Daily Planet', role: 'Editor', score: 20, tags: ['Cold'], status: 'lead', lastActive: '3d ago' },
  { id: '6', name: 'Frank Castle', email: 'frank@punish.net', company: 'Marvel', role: 'Security', score: 10, tags: ['Blocked'], status: 'inactive', lastActive: '1mo ago' },
  { id: '7', name: 'Gwen Stacy', email: 'gwen@spider.com', company: 'Oscorp', role: 'Intern', score: 55, tags: ['Student'], status: 'lead', lastActive: '4h ago' },
  { id: '8', name: 'Harry Potter', email: 'harry@magic.uk', company: 'Ministry', role: 'Auror', score: 88, tags: ['Magic', 'VIP'], status: 'active', lastActive: '1h ago' },
];

export const Audience: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>(MOCK_CONTACTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddContact = (newContactData: Omit<Contact, 'id' | 'score' | 'lastActive' | 'avatar'>) => {
    const newContact: Contact = {
      ...newContactData,
      id: Math.random().toString(36).substr(2, 9),
      score: 0,
      lastActive: 'Just now',
      avatar: undefined 
    };
    setContacts([newContact, ...contacts]);
  };

  return (
    <div className="h-full flex flex-col bg-slate-50/50">
      
      {/* Hero Banner - Replanejar Style */}
      <div className="p-8 pb-0">
          <div className="w-full rounded-2xl bg-black text-white relative overflow-hidden shadow-xl min-h-[220px] flex items-center">
              {/* Abstract Gradient Background */}
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
              <div className="absolute top-[-50%] left-[-10%] w-[60%] h-[200%] bg-purple-600/30 blur-[80px] rounded-full animate-pulse"></div>
              <div className="absolute bottom-[-50%] right-[-10%] w-[60%] h-[200%] bg-orange-500/30 blur-[80px] rounded-full animate-pulse delay-1000"></div>
              
              <div className="relative z-10 p-10 max-w-2xl">
                  <div className="flex items-center gap-2 mb-3">
                     <span className="p-1 rounded bg-white/10 backdrop-blur-md border border-white/10"><Zap size={14} className="text-orange-400" /></span>
                     <span className="text-xs font-semibold tracking-wider uppercase text-slate-300">Integrações</span>
                  </div>
                  <h1 className="text-4xl font-bold mb-3 tracking-tight">Replanejar Integrações</h1>
                  <p className="text-slate-300 text-lg font-light leading-relaxed">
                      Integre suas principais ferramentas ao Replanejar CRM e automatize seu fluxo de trabalho em segundos.
                  </p>
              </div>

              {/* Decorative Curve */}
              <svg className="absolute right-0 bottom-0 h-full w-1/3 text-white/5" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
              </svg>
          </div>
      </div>

      {/* Header Area */}
      <div className="p-8 pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Todos os Contatos</h2>
          <p className="text-slate-500 text-sm mt-1">Gerencie sua base de leads e clientes.</p>
        </div>
        <div className="flex gap-3">
            <Button variant="outline" className="bg-white hover:bg-slate-50 text-slate-700 border-slate-200">
                <Download size={16} className="mr-2" />
                Exportar
            </Button>
            <Button onClick={() => setIsModalOpen(true)} className="bg-slate-900 text-white hover:bg-black border-none shadow-lg shadow-slate-900/10">
                <Plus size={18} className="mr-2" />
                Novo Contato
            </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="px-8 pb-6">
          <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="relative flex-1 max-w-md group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-900 transition-colors" size={18} />
            <input 
                type="text" 
                placeholder="Pesquisar por nome, email..." 
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-transparent focus:bg-slate-50 focus:outline-none transition-all text-sm text-slate-900 placeholder:text-slate-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            </div>
            <div className="h-6 w-[1px] bg-slate-100 mx-2"></div>
            <div className="flex gap-2">
                <span className="px-3 py-1.5 rounded-lg bg-slate-50 text-xs font-medium text-slate-600 border border-slate-100 cursor-pointer hover:border-slate-300 transition-colors">VIP</span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-50 text-xs font-medium text-slate-600 border border-slate-100 cursor-pointer hover:border-slate-300 transition-colors">Leads</span>
            </div>
            <Button variant="ghost" size="sm" className="ml-auto text-slate-500 hover:text-slate-900">
            <Filter size={16} className="mr-2" />
            Filtros
            </Button>
        </div>
      </div>

      {/* Table Area */}
      <div className="flex-1 px-8 pb-8 overflow-hidden">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-full flex flex-col">
            <ContactTable data={filteredContacts} searchTerm={searchTerm} />
        </div>
      </div>

      <NewContactModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleAddContact}
      />
    </div>
  );
};