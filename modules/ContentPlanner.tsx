import React, { useState } from 'react';
import { Calendar, Sparkles, Plus, MoreHorizontal, Video, Image as ImageIcon, FileText } from 'lucide-react';
import { generateSocialCaption } from '../services/geminiService';

const mockColumns = [
  { id: 'idea', title: 'Ideia', color: 'bg-slate-200' },
  { id: 'recording', title: 'A Gravar', color: 'bg-orange-200' },
  { id: 'scheduled', title: 'Agendado', color: 'bg-blue-200' },
  { id: 'published', title: 'Publicado', color: 'bg-emerald-200' },
];

const mockCards = [
  { id: 1, title: 'Reels: 3 Erros no Posicionamento', status: 'idea', type: 'video', date: null },
  { id: 2, title: 'Carrossel: O Arquétipo do Mago', status: 'recording', type: 'image', date: '2023-11-15' },
  { id: 3, title: 'Post: Bastidores da Consultoria', status: 'scheduled', type: 'text', date: '2023-11-10' },
  { id: 4, title: 'Reels: Transformação de Cliente', status: 'published', type: 'video', date: '2023-11-05' },
];

export const ContentPlanner: React.FC = () => {
  const [cards, setCards] = useState(mockCards);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCaption, setGeneratedCaption] = useState('');

  const handleGenerateCaption = async () => {
    setIsGenerating(true);
    const caption = await generateSocialCaption('A importância de alinhar o arquétipo da marca com a comunicação visual');
    setGeneratedCaption(caption);
    setIsGenerating(false);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video size={14} className="text-purple-500" />;
      case 'image': return <ImageIcon size={14} className="text-blue-500" />;
      case 'text': return <FileText size={14} className="text-orange-500" />;
      default: return null;
    }
  };

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
            <Calendar className="text-emerald-500" />
            Content & Social Planner
          </h1>
          <p className="text-slate-500 mt-1">Planejamento de conteúdo guiado pelo arquétipo da marca.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleGenerateCaption}
            disabled={isGenerating}
            className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-70"
          >
            <Sparkles size={16} />
            {isGenerating ? 'Gerando...' : 'AI Copywriter'}
          </button>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2">
            <Plus size={16} />
            Nova Ideia
          </button>
        </div>
      </div>

      {generatedCaption && (
        <div className="mb-6 bg-purple-50 border border-purple-100 rounded-xl p-4 relative">
          <button 
            onClick={() => setGeneratedCaption('')}
            className="absolute top-4 right-4 text-purple-400 hover:text-purple-600"
          >
            &times;
          </button>
          <h3 className="text-sm font-semibold text-purple-900 mb-2 flex items-center gap-2">
            <Sparkles size={14} /> Legenda Gerada (Baseada no Arquétipo)
          </h3>
          <div 
            className="text-sm text-purple-800 whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: generatedCaption }}
          />
        </div>
      )}

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
        {mockColumns.map(col => (
          <div key={col.id} className="flex-shrink-0 w-80 flex flex-col bg-slate-100/50 rounded-2xl p-4 border border-slate-200/60">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${col.color}`}></div>
                <h3 className="font-semibold text-slate-700">{col.title}</h3>
                <span className="text-xs font-medium text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">
                  {cards.filter(c => c.status === col.id).length}
                </span>
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <MoreHorizontal size={16} />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-1">
              {cards.filter(c => c.status === col.id).map(card => (
                <div key={card.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-slate-50 text-slate-600 border border-slate-100">
                      {getTypeIcon(card.type)}
                      <span className="capitalize">{card.type}</span>
                    </span>
                    <button className="text-slate-300 hover:text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                  <h4 className="font-medium text-slate-900 text-sm leading-snug mb-3">
                    {card.title}
                  </h4>
                  {card.date && (
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Calendar size={12} />
                      {new Date(card.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
