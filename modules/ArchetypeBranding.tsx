import React, { useState, useEffect } from 'react';
import { Sparkles, Save, Palette, MessageSquare, Target } from 'lucide-react';
import { getArchetypeContext, setArchetypeContext } from '../services/geminiService';

export const ArchetypeBranding: React.FC = () => {
  const [archetype, setArchetype] = useState('O Mago');
  const [tone, setTone] = useState('Visionário, carismático, transformador');
  const [coreMessage, setCoreMessage] = useState('Transformando o complexo em simples e mágico.');
  const [colors, setColors] = useState(['#8b5cf6', '#18181b', '#f4f4f5']);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Initialize context
    const currentContext = getArchetypeContext();
    if (currentContext) {
      // In a real app, we'd parse this or fetch from DB.
      // For now, we just use the local state to build the context.
    }
  }, []);

  const handleSave = () => {
    setIsSaving(true);
    const newContext = `Archetype: ${archetype}. Tone of Voice: ${tone}. Core Message: ${coreMessage}. Colors: ${colors.join(', ')}.`;
    setArchetypeContext(newContext);
    
    setTimeout(() => {
      setIsSaving(false);
    }, 800);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
          <Sparkles className="text-purple-500" />
          Archetype Branding
        </h1>
        <p className="text-slate-500 mt-1">Defina a essência da marca. Este contexto guiará todas as IAs do sistema.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900">Identidade Base</h2>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <Target size={16} className="text-slate-400" />
                Arquétipo Predominante
              </label>
              <select 
                value={archetype}
                onChange={(e) => setArchetype(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="O Mago">O Mago</option>
                <option value="O Herói">O Herói</option>
                <option value="O Sábio">O Sábio</option>
                <option value="O Criador">O Criador</option>
                <option value="O Governante">O Governante</option>
                <option value="O Amante">O Amante</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <MessageSquare size={16} className="text-slate-400" />
                Tom de Voz
              </label>
              <input 
                type="text"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: Inspirador, direto, acolhedor..."
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Mensagem Central (Core Message)</label>
            <textarea 
              value={coreMessage}
              onChange={(e) => setCoreMessage(e.target.value)}
              rows={3}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              placeholder="A grande promessa ou manifesto da marca..."
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Palette size={16} className="text-slate-400" />
              Paleta de Cores
            </label>
            <div className="flex items-center gap-4">
              {colors.map((color, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div 
                    className="w-10 h-10 rounded-full border border-slate-200 shadow-sm"
                    style={{ backgroundColor: color }}
                  />
                  <input 
                    type="text" 
                    value={color}
                    onChange={(e) => {
                      const newColors = [...colors];
                      newColors[idx] = e.target.value;
                      setColors(newColors);
                    }}
                    className="w-24 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-slate-800 transition-colors disabled:opacity-70"
          >
            <Save size={18} />
            {isSaving ? 'Salvando...' : 'Salvar Arquétipo'}
          </button>
        </div>
      </div>
    </div>
  );
};
