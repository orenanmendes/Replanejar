import React, { useState } from 'react';
import { X, ChevronDown, Calendar } from 'lucide-react';

interface NewDealModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (deal: any) => void;
}

export const NewDealModal: React.FC<NewDealModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    contactId: '',
    stage: 'lead',
    value: '',
    closingDate: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ title: '', contactId: '', stage: 'lead', value: '', closingDate: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-[2px] transition-opacity">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="p-5 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900">Nova oportunidade</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-5">
          {/* Nome */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">Nome</label>
            <input 
              required
              type="text" 
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-100 focus:border-slate-400 transition-all text-sm text-slate-900 placeholder:text-slate-400"
              placeholder="Digite o nome da oportunidade"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          {/* Contato Associado */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">Contato associado</label>
            <div className="relative">
                <select 
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-100 focus:border-slate-400 transition-all text-sm text-slate-900 appearance-none bg-white cursor-pointer"
                value={formData.contactId}
                onChange={e => setFormData({...formData, contactId: e.target.value})}
                >
                    <option value="" disabled>Selecione um contato</option>
                    <option value="Acme Corp">Acme Corp</option>
                    <option value="DesignStudio">DesignStudio</option>
                    <option value="WebFlow Inc">WebFlow Inc</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Etapa */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">Etapa</label>
            <div className="relative">
                <select 
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-100 focus:border-slate-400 transition-all text-sm text-slate-900 appearance-none bg-white cursor-pointer"
                value={formData.stage}
                onChange={e => setFormData({...formData, stage: e.target.value})}
                >
                    <option value="lead">Nova Etapa</option>
                    <option value="contacted">Contatado</option>
                    <option value="proposal">Proposta</option>
                    <option value="won">Win</option>
                    <option value="lost">Lost</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Valor */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">Valor</label>
            <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-medium">R$</span>
                <input 
                type="number" 
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-100 focus:border-slate-400 transition-all text-sm text-slate-900 placeholder:text-slate-400"
                placeholder="Digite o valor"
                value={formData.value}
                onChange={e => setFormData({...formData, value: e.target.value})}
                />
            </div>
          </div>

          {/* Data de Fechamento */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">Data de fechamento</label>
            <div className="relative">
                <input 
                type="date" 
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-100 focus:border-slate-400 transition-all text-sm text-slate-900 placeholder:text-slate-400"
                value={formData.closingDate}
                onChange={e => setFormData({...formData, closingDate: e.target.value})}
                />
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Actions */}
          <div className="pt-6 flex gap-3 justify-end">
             <button 
                type="button" 
                onClick={onClose}
                className="px-6 py-2.5 rounded-full border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
             >
                Cancelar
             </button>
             <button 
                type="submit"
                className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-black transition-colors shadow-lg shadow-slate-900/10"
             >
                Criar oportunidade
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};