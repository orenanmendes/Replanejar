import React, { useState } from 'react';
import { Upload, FileText, Send, BrainCircuit, Bot, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { queryMemory } from '../services/geminiService';

export const Memory: React.FC = () => {
  const [context, setContext] = useState('');
  const [query, setQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'chat'>('upload');

  const handleQuery = async () => {
    if (!query) return;
    
    const newHistory = [...chatHistory, { role: 'user' as const, text: query }];
    setChatHistory(newHistory);
    setQuery('');
    setLoading(true);

    // If context is empty, add a dummy context for demo purposes if user hasn't typed anything
    const effectiveContext = context || "The user hasn't uploaded any documents yet. Please ask them to upload context in the 'Knowledge Base' tab.";

    const answer = await queryMemory(effectiveContext, query);
    
    setChatHistory([...newHistory, { role: 'ai', text: answer }]);
    setLoading(false);
  };

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <div className="bg-violet-100 p-2 rounded-lg text-violet-600">
                <BrainCircuit size={28} />
            </div>
            AI Memory (RAG)
        </h1>
        <p className="text-slate-500 mt-1 ml-14">Upload documents and chat with your business knowledge base.</p>
      </div>

      <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex">
        {/* Sidebar Tabs */}
        <div className="w-72 bg-slate-50 border-r border-slate-200 p-6 space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Modules</h3>
            <button 
                onClick={() => setActiveTab('upload')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 font-medium transition-all ${activeTab === 'upload' ? 'bg-white border border-slate-200 shadow-sm text-violet-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
            >
                <Upload size={18} className={activeTab === 'upload' ? 'text-violet-500' : 'text-slate-400'} />
                Knowledge Base
            </button>
            <button 
                onClick={() => setActiveTab('chat')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 font-medium transition-all ${activeTab === 'chat' ? 'bg-white border border-slate-200 shadow-sm text-violet-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
            >
                <Bot size={18} className={activeTab === 'chat' ? 'text-violet-500' : 'text-slate-400'} />
                Chat Assistant
            </button>
            
            <div className="mt-10 p-4 bg-violet-50 rounded-xl border border-violet-100">
                <div className="flex items-center gap-2 text-violet-800 font-semibold text-sm mb-1">
                    <Sparkles size={14} /> Pro Feature
                </div>
                <p className="text-xs text-violet-600/80 leading-relaxed">
                    Connect your Google Drive to sync documents automatically.
                </p>
            </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-0 relative bg-white">
            {activeTab === 'upload' && (
                <div className="p-10 max-w-3xl mx-auto h-full flex flex-col">
                    <h2 className="text-xl font-bold text-slate-900 mb-2">Add Context</h2>
                    <p className="text-slate-500 text-sm mb-8">
                        Paste text content from your documents here. The AI will ingest this to answer your queries accurately.
                    </p>
                    
                    <div className="space-y-6 flex-1 flex flex-col">
                        <div className="flex-1 relative">
                             <textarea 
                                className="w-full h-full p-6 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-100 focus:border-violet-500 outline-none text-sm leading-relaxed bg-slate-50 resize-none transition-all shadow-inner"
                                placeholder="Paste your business policies, product manuals, or sales scripts here..."
                                value={context}
                                onChange={(e) => setContext(e.target.value)}
                            />
                        </div>
                        <div className="flex justify-end pt-2">
                            <Button onClick={() => setActiveTab('chat')} className="px-8">
                                Save Context & Start Chat
                            </Button>
                        </div>
                    </div>

                    <div className="mt-10 border-t border-slate-100 pt-8">
                        <h3 className="font-semibold text-slate-900 mb-4 text-sm">Recently Processed</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:border-violet-200 transition-colors group cursor-pointer bg-slate-50/50">
                                <div className="bg-red-50 p-2.5 rounded-lg text-red-500 group-hover:bg-red-100 transition-colors"><FileText size={20} /></div>
                                <div className="text-sm">
                                    <div className="font-medium text-slate-700">Q4_Sales_Strategy.pdf</div>
                                    <div className="text-slate-400 text-xs mt-0.5">2.4 MB • Uploaded yesterday</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:border-violet-200 transition-colors group cursor-pointer bg-slate-50/50">
                                <div className="bg-blue-50 p-2.5 rounded-lg text-blue-500 group-hover:bg-blue-100 transition-colors"><FileText size={20} /></div>
                                <div className="text-sm">
                                    <div className="font-medium text-slate-700">Pricing_2024.pdf</div>
                                    <div className="text-slate-400 text-xs mt-0.5">1.1 MB • Uploaded 2 days ago</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'chat' && (
                <div className="flex flex-col h-full bg-white">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                        {chatHistory.length === 0 && (
                            <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
                                <div className="w-16 h-16 bg-violet-50 rounded-2xl flex items-center justify-center mb-6 text-violet-500">
                                    <Bot size={32} />
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900">AI Knowledge Assistant</h3>
                                <p className="text-slate-500 max-w-sm mt-2">Ask me anything about the documents you've uploaded. I can summarize, find facts, or draft content.</p>
                            </div>
                        )}
                        {chatHistory.map((msg, idx) => (
                            <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${
                                    msg.role === 'user' ? 'bg-violet-100 text-violet-700' : 'bg-slate-100 text-slate-600'
                                }`}>
                                    {msg.role === 'user' ? 'JD' : <Bot size={16} />}
                                </div>
                                <div className={`max-w-[75%] rounded-2xl px-6 py-4 text-sm leading-relaxed shadow-sm ${
                                    msg.role === 'user' 
                                    ? 'bg-violet-600 text-white rounded-tr-none' 
                                    : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-sm'
                                }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0 mt-1">
                                    <Bot size={16} />
                                </div>
                                <div className="bg-slate-50 border border-slate-100 text-slate-400 rounded-2xl rounded-tl-none px-6 py-4 text-sm flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100"></span>
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200"></span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <div className="p-6 border-t border-slate-100 bg-white">
                        <div className="relative max-w-4xl mx-auto">
                            <input 
                                type="text" 
                                className="w-full pl-6 pr-14 py-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white shadow-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all text-sm"
                                placeholder="Ask a question..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
                            />
                            <button 
                                onClick={handleQuery}
                                disabled={loading || !query}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-violet-600 text-white rounded-lg hover:bg-violet-700 disabled:opacity-50 transition-colors shadow-sm"
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};