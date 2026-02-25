import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Type,
  Image as ImageIcon,
  MousePointer2,
  GripVertical,
  Trash2,
  ChevronLeft,
  Settings,
  Plus,
  Send,
  Save,
  Search,
  Filter,
  MoreHorizontal,
  BarChart2,
  Mail,
  X,
  ChevronDown
} from 'lucide-react';
import { Button } from '../components/ui/Button';

// --- Types & Mock Data ---

type ViewState = 'list' | 'metrics' | 'editor';
type BlockType = 'text' | 'image' | 'button' | 'spacer';

interface EmailBlock {
  id: string;
  type: BlockType;
  content: any;
  styles: any;
}

interface EmailCampaign {
  id: string;
  title: string;
  status: 'draft' | 'sent' | 'scheduled';
  opens?: string;
  ctor?: string;
  date: string;
}

const MOCK_EMAILS: EmailCampaign[] = [
  { id: '1', title: 'Novidades de Fevereiro', status: 'sent', opens: '42%', ctor: '12%', date: '05/02/2026' },
  { id: '2', title: 'Bem-vindo ao Replanejar', status: 'draft', opens: '-', ctor: '-', date: '07/02/2026' },
];

const INITIAL_BLOCKS: EmailBlock[] = [
  {
    id: '1',
    type: 'image',
    content: { src: 'https://picsum.photos/600/200', alt: 'Header Image' },
    styles: { borderRadius: '8px', width: '100%' }
  },
  {
    id: '2',
    type: 'text',
    content: { text: '# Olá, Nome!\n\nEstamos felizes em ter você aqui. Este é o novo editor de emails do Replanejar CRM.' },
    styles: { textAlign: 'left', color: '#1e293b', padding: '10px 0' }
  },
  {
    id: '3',
    type: 'button',
    content: { text: 'Começar Agora', url: '#' },
    styles: { backgroundColor: '#18181b', color: '#ffffff', borderRadius: '6px', textAlign: 'center' }
  }
];

// --- Main Component ---

export const Emails: React.FC = () => {
  const [view, setView] = useState<ViewState>('list');
  const [emails, setEmails] = useState<EmailCampaign[]>(MOCK_EMAILS);

  // Editor State
  const [blocks, setBlocks] = useState<EmailBlock[]>(INITIAL_BLOCKS);
  const [emailTitle, setEmailTitle] = useState('Novo email');

  return (
    <div className="h-full bg-white flex flex-col">
      {view === 'list' && <ListView setView={setView} emails={emails} />}
      {view === 'metrics' && <MetricsView setView={setView} />}
      {view === 'editor' && (
        <EditorView 
          onBack={() => setView('list')} 
          blocks={blocks} 
          setBlocks={setBlocks}
          title={emailTitle}
          setTitle={setEmailTitle}
        />
      )}
    </div>
  );
};

// --- Sub-Views ---

const ListView: React.FC<{ setView: (v: ViewState) => void, emails: EmailCampaign[] }> = ({ setView, emails }) => {
  return (
    <div className="p-8 h-full flex flex-col animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
           <div className="flex items-center gap-3 mb-1">
             <Mail className="text-slate-400" size={20} />
             <h1 className="text-xl font-bold text-slate-900">Emails</h1>
           </div>
           
           <div className="flex gap-2 mt-4">
              <button className="px-4 py-1.5 rounded-full bg-slate-900 text-white text-sm font-medium transition-transform active:scale-95">
                Emails
              </button>
              <button 
                onClick={() => setView('metrics')}
                className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 text-sm font-medium transition-colors"
              >
                Métricas
              </button>
           </div>
        </div>

        <Button 
          onClick={() => setView('editor')}
          className="bg-slate-900 text-white hover:bg-black rounded-full px-6 py-2.5 flex items-center gap-2 shadow-lg shadow-slate-900/10"
        >
           <Plus size={18} />
           Novo email
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm text-slate-500 font-medium">
           Todos os emails <span className="text-slate-300 mx-2">|</span> {emails.length} de {emails.length}
        </div>
        <div className="flex gap-3">
           <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Search size={18} />
           </button>
           <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Filter size={18} />
           </button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-left border-collapse">
            <thead>
                <tr className="border-b border-slate-100">
                    <th className="py-4 pl-4 w-10"><input type="checkbox" className="rounded border-slate-300" /></th>
                    <th className="py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Título</th>
                    <th className="py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Opens</th>
                    <th className="py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">CTOR</th>
                    <th className="py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Data</th>
                    <th className="py-4 px-4 w-10"></th>
                </tr>
            </thead>
            <tbody>
                {emails.map((email) => (
                    <tr key={email.id} className="group hover:bg-slate-50/50 transition-colors border-b border-slate-50">
                        <td className="py-4 pl-4"><input type="checkbox" className="rounded border-slate-300" /></td>
                        <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg text-slate-400">
                                    <FileText size={16} />
                                </div>
                                <span className="text-sm font-semibold text-slate-900">{email.title}</span>
                            </div>
                        </td>
                        <td className="py-4 px-4">
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border ${
                                email.status === 'sent' 
                                ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                                : 'bg-slate-100 text-slate-500 border-slate-200'
                            }`}>
                                {email.status === 'sent' ? 'Enviado' : 'Rascunho'}
                            </span>
                        </td>
                        <td className="py-4 px-4 text-sm text-slate-600">{email.opens}</td>
                        <td className="py-4 px-4 text-sm text-slate-600">{email.ctor}</td>
                        <td className="py-4 px-4 text-sm text-slate-500">{email.date}</td>
                        <td className="py-4 px-4 text-right">
                            <button className="text-slate-300 hover:text-slate-600 transition-colors">
                                <MoreHorizontal size={18} />
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};

const MetricsView: React.FC<{ setView: (v: ViewState) => void }> = ({ setView }) => {
  return (
    <div className="p-8 h-full flex flex-col animate-in fade-in duration-300 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
            <div>
            <div className="flex items-center gap-3 mb-1">
                <BarChart2 className="text-slate-400" size={20} />
                <h1 className="text-xl font-bold text-slate-900">Métricas de Email</h1>
            </div>
            
            <div className="flex gap-2 mt-4">
                <button 
                    onClick={() => setView('list')}
                    className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 text-sm font-medium transition-colors"
                >
                    Emails
                </button>
                <button className="px-4 py-1.5 rounded-full bg-slate-900 text-white text-sm font-medium transition-transform active:scale-95">
                    Métricas
                </button>
            </div>
            </div>
             
             <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm text-slate-600 shadow-sm">
                 <Calendar size={14} />
                 <span>Esta semana: 02 de Fev, 2026</span>
                 <ArrowRight size={14} className="text-slate-400" />
                 <span>Hoje</span>
             </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
            <MetricCard label="Total de envios" value="1,240" sub="0" />
            <MetricCard label="Taxa de abertura" value="42.5%" sub="0%" />
            <MetricCard label="CTOR" value="12.8%" sub="0%" />
            <MetricCard label="Bounce" value="0.4%" sub="0%" />
        </div>

        {/* Charts Area */}
        <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-8 min-h-[400px] flex flex-col">
                <div className="flex items-center justify-between mb-8">
                     <h3 className="font-bold text-slate-900 flex items-center gap-2">
                        <ArrowUpRight size={18} className="text-slate-400" /> Performance
                     </h3>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <div className="relative mb-6">
                         <div className="w-48 h-24 border-t-2 border-r-2 border-l-2 border-orange-400 rounded-t-full opacity-20 absolute top-0 left-1/2 -translate-x-1/2"></div>
                         <div className="w-32 h-16 border-t-2 border-r-2 border-l-2 border-purple-500 rounded-t-full opacity-20 absolute bottom-0 left-1/2 -translate-x-1/2"></div>
                         <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center relative z-10 shadow-sm border border-slate-100">
                            <Mail size={24} className="text-slate-300" />
                         </div>
                    </div>
                    <h4 className="font-bold text-slate-900 mb-2">Sem dados suficientes</h4>
                    <p className="text-sm text-slate-500 max-w-xs">Envie mais campanhas para visualizar a performance detalhada ao longo do tempo.</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-8 min-h-[400px] flex flex-col">
                <div className="flex items-center justify-between mb-8">
                     <h3 className="font-bold text-slate-900 flex items-center gap-2">
                        <Trophy size={18} className="text-slate-400" /> Top emails
                     </h3>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <div className="relative mb-6">
                         <div className="w-48 h-24 border-t-2 border-r-2 border-l-2 border-blue-400 rounded-t-full opacity-20 absolute top-0 left-1/2 -translate-x-1/2"></div>
                         <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center relative z-10 shadow-sm border border-slate-100">
                            <Mail size={24} className="text-slate-300" />
                         </div>
                    </div>
                    <h4 className="font-bold text-slate-900 mb-2">Nenhum email top performer</h4>
                    <p className="text-sm text-slate-500 max-w-xs">O ranking dos seus melhores emails aparecerá aqui assim que houver engajamento.</p>
                </div>
            </div>
        </div>
    </div>
  );
};

// --- Editor View (The Complex One) ---

const EditorView: React.FC<{ 
    onBack: () => void, 
    blocks: EmailBlock[], 
    setBlocks: React.Dispatch<React.SetStateAction<EmailBlock[]>>,
    title: string,
    setTitle: (t: string) => void
}> = ({ onBack, blocks, setBlocks, title, setTitle }) => {
    const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
    const [isConfigOpen, setIsConfigOpen] = useState(false);
    
    // Drag & Drop Sensors
    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            setBlocks((items) => {
                const oldIndex = items.findIndex((i) => i.id === active.id);
                const newIndex = items.findIndex((i) => i.id === over?.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    const addBlock = (type: BlockType) => {
        const newBlock: EmailBlock = {
            id: Math.random().toString(36).substr(2, 9),
            type,
            content: getDefaultContent(type),
            styles: getDefaultStyles(type)
        };
        setBlocks([...blocks, newBlock]);
        setSelectedBlockId(newBlock.id);
    };

    const updateBlock = (id: string, updates: Partial<EmailBlock>) => {
        setBlocks(blocks.map(b => b.id === id ? { ...b, ...updates } : b));
    };

    const deleteBlock = (id: string) => {
        setBlocks(blocks.filter(b => b.id !== id));
        if (selectedBlockId === id) setSelectedBlockId(null);
    };

    const selectedBlock = blocks.find(b => b.id === selectedBlockId);

    return (
        <div className="flex flex-col h-full bg-slate-50/50 animate-in slide-in-from-right duration-300">
            {/* 1. Top Bar */}
            <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 flex-shrink-0 sticky top-0 z-30">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={onBack}
                        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
                    >
                        <ChevronLeft size={16} /> Voltar
                    </button>
                    <div className="h-4 w-[1px] bg-slate-200"></div>
                    <div className="flex items-center gap-2 text-slate-400">
                        <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                        <span className="text-xs font-medium uppercase tracking-wider">Rascunho</span>
                    </div>
                </div>

                <div className="absolute left-1/2 -translate-x-1/2 w-[400px]">
                    <input 
                        type="text" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full text-center font-bold text-slate-900 placeholder:text-slate-300 focus:outline-none bg-transparent hover:bg-slate-50 focus:bg-slate-50 py-1 rounded transition-colors truncate"
                        placeholder="Adicione um título"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" onClick={() => setIsConfigOpen(true)}>
                        <Settings size={16} className="mr-2" /> Configurações
                    </Button>
                    <Button size="sm" className="bg-slate-900 hover:bg-black text-white px-6">
                        Enviar <Send size={14} className="ml-2" />
                    </Button>
                </div>
            </header>

            {/* 2. Main Workspace */}
            <div className="flex-1 flex overflow-hidden">
                
                {/* Canvas Area */}
                <div className="flex-1 overflow-y-auto custom-scrollbar flex justify-center p-12" onClick={() => setSelectedBlockId(null)}>
                    <div className="w-[600px] min-h-[800px] bg-white shadow-xl shadow-slate-200/50 border border-slate-200 rounded-xl flex flex-col transition-all" onClick={(e) => e.stopPropagation()}>
                        <DndContext 
                            sensors={sensors} 
                            collisionDetection={closestCenter} 
                            onDragEnd={handleDragEnd}
                        >
                            <SortableContext 
                                items={blocks.map(b => b.id)} 
                                strategy={verticalListSortingStrategy}
                            >
                                <div className="p-8 flex flex-col h-full">
                                    {blocks.length === 0 ? (
                                        <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-xl text-slate-400 gap-4">
                                            <div className="p-4 bg-slate-50 rounded-full">
                                                <Plus size={24} />
                                            </div>
                                            <p className="font-medium">Comece adicionando blocos aqui</p>
                                        </div>
                                    ) : (
                                        blocks.map((block) => (
                                            <SortableBlock 
                                                key={block.id} 
                                                block={block} 
                                                isSelected={selectedBlockId === block.id}
                                                onSelect={() => setSelectedBlockId(block.id)}
                                            />
                                        ))
                                    )}
                                </div>
                            </SortableContext>
                        </DndContext>
                    </div>
                </div>

                {/* Right Sidebar (Properties OR Block Menu) */}
                <div className="w-80 bg-white border-l border-slate-200 h-full flex flex-col shadow-[-4px_0_24px_-12px_rgba(0,0,0,0.05)] z-20">
                    {selectedBlock ? (
                        <div className="flex flex-col h-full animate-in slide-in-from-right duration-200">
                             <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                                <span className="font-bold text-sm text-slate-900 uppercase tracking-wide flex items-center gap-2">
                                    <Settings size={14} /> Editar {selectedBlock.type}
                                </span>
                                <div className="flex gap-1">
                                    <button onClick={() => deleteBlock(selectedBlock.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                                        <Trash2 size={16} />
                                    </button>
                                    <button onClick={() => setSelectedBlockId(null)} className="p-1.5 hover:bg-slate-200 rounded text-slate-500 transition-colors">
                                        <X size={16} />
                                    </button>
                                </div>
                             </div>
                             
                             <div className="p-6 space-y-6 flex-1 overflow-y-auto custom-scrollbar">
                                <PropertyEditor 
                                  block={selectedBlock} 
                                  onChange={(updates) => updateBlock(selectedBlock.id, updates)} 
                                />
                             </div>
                        </div>
                    ) : (
                        <div className="flex flex-col h-full">
                            <div className="p-5 border-b border-slate-100 bg-slate-50/30">
                                <h2 className="font-bold text-sm text-slate-900 uppercase tracking-wide">Blocos de Conteúdo</h2>
                            </div>
                            
                            <div className="p-5 grid grid-cols-2 gap-3">
                               <BlockOption icon={Type} label="Texto" onClick={() => addBlock('text')} />
                               <BlockOption icon={ImageIcon} label="Imagem" onClick={() => addBlock('image')} />
                               <BlockOption icon={MousePointer2} label="Botão" onClick={() => addBlock('button')} />
                               <BlockOption icon={Plus} label="Espaço" onClick={() => addBlock('spacer')} />
                            </div>

                            <div className="mt-auto p-5 border-t border-slate-100 bg-slate-50/30">
                                <p className="text-xs text-slate-400 text-center">
                                    Arraste e solte para reordenar os blocos no editor.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* 3. Config Modal / Slide-over */}
            {isConfigOpen && (
                <div className="absolute inset-0 z-50 flex justify-end">
                    <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm transition-opacity" onClick={() => setIsConfigOpen(false)}></div>
                    <div className="w-[400px] bg-white h-full shadow-2xl relative flex flex-col animate-in slide-in-from-right duration-300">
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                            <h2 className="font-bold text-lg text-slate-900">Configurações</h2>
                            <button onClick={() => setIsConfigOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
                                <X size={20} />
                            </button>
                        </div>
                        
                        <div className="p-8 flex-1 overflow-y-auto space-y-8">
                            <div>
                                <label className="block text-xs font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-full w-fit mb-4">Emails</label>
                                <div className="space-y-5">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-bold text-slate-700">Assunto</label>
                                        <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-100 transition-all text-sm" placeholder="Digite um assunto para o seu conteúdo" />
                                        <p className="text-xs text-slate-400">Sugerido entre 20 e 50 caracteres.</p>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-bold text-slate-700">Remetente</label>
                                        <p className="text-xs text-slate-500 mb-2">Defina o nome e endereço de remetente.</p>
                                        
                                        <div className="space-y-3">
                                            <div className="relative">
                                                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-100 transition-all text-sm appearance-none bg-white">
                                                    <option>Selecione um endereço</option>
                                                    <option>contato@replanejar.com</option>
                                                </select>
                                                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                            </div>
                                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-100 transition-all text-sm" placeholder="Digite um nome de remetente" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-slate-100 flex gap-3">
                            <Button variant="outline" className="flex-1" onClick={() => setIsConfigOpen(false)}>Enviar teste</Button>
                            <Button className="flex-1 bg-slate-900 text-white hover:bg-black" onClick={() => setIsConfigOpen(false)}>Salvar alterações</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// --- Helper Components ---

const MetricCard: React.FC<{ label: string, value: string, sub: string }> = ({ label, value, sub }) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-32">
        <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase tracking-wider">
            {label === 'Total de envios' && <Mail size={14} />}
            {label === 'Taxa de abertura' && <MousePointer2 size={14} />}
            {label}
        </div>
        <div>
            <div className="text-3xl font-bold text-slate-900 tracking-tight">{value}</div>
            <div className="text-sm text-slate-400 font-medium mt-1">{sub}</div>
        </div>
    </div>
);

import { Calendar, ArrowUpRight, Trophy, ArrowRight, FileText } from 'lucide-react';

// Reuse existing Drag & Drop Components with tweaked styles
const SortableBlock: React.FC<{ block: EmailBlock, isSelected: boolean, onSelect: () => void }> = ({ block, isSelected, onSelect }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: block.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onSelect}
      className={`group relative mb-3 rounded-lg transition-all ring-offset-2 cursor-pointer ${isSelected ? 'ring-2 ring-slate-900 bg-slate-50 z-10 shadow-sm' : 'hover:bg-slate-50 border border-transparent hover:border-slate-200'}`}
    >
      <div {...attributes} {...listeners} className={`absolute -left-8 top-1/2 -translate-y-1/2 p-1.5 cursor-move text-slate-300 hover:text-slate-600 rounded opacity-0 ${isSelected ? 'opacity-100' : 'group-hover:opacity-100'} transition-opacity`}>
         <GripVertical size={16} />
      </div>
      <div className="pointer-events-none p-1">
         <BlockRenderer block={block} />
      </div>
    </div>
  );
};

const BlockRenderer: React.FC<{ block: EmailBlock }> = ({ block }) => {
  const { type, content, styles } = block;
  switch (type) {
    case 'text': return <div style={styles} className="whitespace-pre-wrap font-sans text-sm leading-relaxed">{content.text}</div>;
    case 'image': return <img src={content.src} alt={content.alt} style={{ ...styles, display: 'block', maxWidth: '100%' }} />;
    case 'button': return <div style={{ textAlign: styles.textAlign || 'center', padding: '10px 0' }}><span style={{ display: 'inline-block', backgroundColor: styles.backgroundColor, color: styles.color, padding: '12px 24px', borderRadius: styles.borderRadius, textDecoration: 'none', fontWeight: 'bold', fontSize: '14px' }}>{content.text}</span></div>;
    case 'spacer': return <div style={{ height: styles.height || '32px' }}></div>;
    default: return null;
  }
};

const BlockOption: React.FC<{ icon: any, label: string, onClick: () => void }> = ({ icon: Icon, label, onClick }) => (
  <button onClick={onClick} className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-400 hover:shadow-md transition-all gap-2 group">
    <div className="p-2 bg-slate-50 rounded-lg text-slate-500 group-hover:bg-slate-900 group-hover:text-white transition-colors">
      <Icon size={20} />
    </div>
    <span className="font-medium text-slate-700 text-xs">{label}</span>
  </button>
);

const PropertyEditor: React.FC<{ block: EmailBlock, onChange: (updates: Partial<EmailBlock>) => void }> = ({ block, onChange }) => {
  const handleContentChange = (key: string, value: any) => { onChange({ content: { ...block.content, [key]: value } }); };
  const handleStyleChange = (key: string, value: any) => { onChange({ styles: { ...block.styles, [key]: value } }); };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Conteúdo</label>
        {block.type === 'text' && <textarea rows={6} value={block.content.text} onChange={(e) => handleContentChange('text', e.target.value)} className="w-full p-3 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-100 focus:border-slate-400 outline-none resize-none" placeholder="Digite seu texto..." />}
        {block.type === 'button' && (
          <>
            <div className="space-y-1"><label className="text-xs text-slate-500 font-medium">Texto do Botão</label><input type="text" value={block.content.text} onChange={(e) => handleContentChange('text', e.target.value)} className="w-full p-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-slate-400" /></div>
            <div className="space-y-1"><label className="text-xs text-slate-500 font-medium">Link URL</label><input type="text" value={block.content.url} onChange={(e) => handleContentChange('url', e.target.value)} className="w-full p-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-slate-400" placeholder="https://" /></div>
          </>
        )}
        {block.type === 'image' && <div className="space-y-1"><label className="text-xs text-slate-500 font-medium">URL da Imagem</label><input type="text" value={block.content.src} onChange={(e) => handleContentChange('src', e.target.value)} className="w-full p-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-slate-400" /></div>}
      </div>
      <hr className="border-slate-100" />
      <div className="space-y-4">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Estilos</label>
        {block.type === 'button' && (
            <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs text-slate-500 block mb-1">Fundo</label><div className="flex items-center gap-2 border border-slate-200 p-1.5 rounded-lg"><input type="color" value={block.styles.backgroundColor} onChange={(e) => handleStyleChange('backgroundColor', e.target.value)} className="w-6 h-6 rounded cursor-pointer border-0 p-0" /></div></div>
                <div><label className="text-xs text-slate-500 block mb-1">Texto</label><div className="flex items-center gap-2 border border-slate-200 p-1.5 rounded-lg"><input type="color" value={block.styles.color} onChange={(e) => handleStyleChange('color', e.target.value)} className="w-6 h-6 rounded cursor-pointer border-0 p-0" /></div></div>
            </div>
        )}
        {(block.type === 'text' || block.type === 'button') && (
           <div><label className="text-xs text-slate-500 block mb-1">Alinhamento</label><div className="flex bg-slate-100 p-1 rounded-lg">{['left', 'center', 'right'].map((align) => (<button key={align} onClick={() => handleStyleChange('textAlign', align)} className={`flex-1 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${block.styles.textAlign === align ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}>{align === 'left' ? 'Esq' : align === 'center' ? 'Centro' : 'Dir'}</button>))}</div></div>
        )}
        {block.type === 'spacer' && <div><label className="text-xs text-slate-500 block mb-1">Altura ({block.styles.height})</label><input type="range" min="10" max="100" step="2" value={parseInt(block.styles.height || '32')} onChange={(e) => handleStyleChange('height', `${e.target.value}px`)} className="w-full accent-slate-900" /></div>}
      </div>
    </div>
  );
};

function getDefaultContent(type: BlockType) {
  switch (type) {
    case 'text': return { text: 'Edite este texto...' };
    case 'image': return { src: 'https://via.placeholder.com/600x200', alt: 'Imagem' };
    case 'button': return { text: 'Clique Aqui', url: '#' };
    default: return {};
  }
}

function getDefaultStyles(type: BlockType) {
  switch (type) {
    case 'text': return { textAlign: 'left', color: '#334155', padding: '10px 0' };
    case 'image': return { width: '100%', borderRadius: '0px' };
    case 'button': return { backgroundColor: '#18181b', color: '#ffffff', borderRadius: '8px', textAlign: 'center' };
    case 'spacer': return { height: '32px' };
    default: return {};
  }
}
