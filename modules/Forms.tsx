import React from 'react';
import { LayoutTemplate, Type, Hash, Mail, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const Forms: React.FC = () => {
  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Form Builder</h1>
          <p className="text-slate-500 mt-1">Design high-converting landing pages and popups.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline">Preview</Button>
            <Button>Publish</Button>
        </div>
      </div>

      <div className="flex gap-6 h-full">
        {/* Components Panel */}
        <div className="w-72 flex flex-col gap-4">
            <Card className="p-6">
                <h3 className="font-semibold text-sm text-slate-900 mb-4 uppercase tracking-wider">Fields</h3>
                <div className="space-y-3">
                    {[
                        { icon: Type, label: 'Text Input' },
                        { icon: Mail, label: 'Email Address' },
                        { icon: Hash, label: 'Number' },
                        { icon: LayoutTemplate, label: 'Text Area' },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-white hover:border-violet-300 hover:shadow-sm cursor-move transition-all group">
                            <item.icon size={16} className="text-slate-400 group-hover:text-violet-600 transition-colors" />
                            <span className="text-sm font-medium text-slate-700">{item.label}</span>
                        </div>
                    ))}
                </div>
            </Card>
            
            <Card className="p-6 flex-1">
                <h3 className="font-semibold text-sm text-slate-900 mb-4 uppercase tracking-wider">Styling</h3>
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 text-center">
                    <p className="text-xs text-slate-500">Select an element on the canvas to edit its properties.</p>
                </div>
            </Card>
        </div>

        {/* Canvas */}
        <div className="flex-1 bg-slate-100/50 rounded-xl border border-slate-200 shadow-inner p-10 overflow-y-auto flex justify-center">
            <div className="w-full max-w-2xl bg-white min-h-[600px] shadow-sm border border-slate-200 rounded-xl p-12 flex flex-col gap-8 transition-all hover:shadow-md">
                <div className="border-2 border-dashed border-transparent hover:border-violet-200 p-4 rounded-xl relative group transition-colors">
                     <h1 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">Join Our Newsletter</h1>
                     <p className="text-slate-600 text-lg leading-relaxed">Get the latest updates directly to your inbox. No spam, ever.</p>
                </div>
                
                <div className="space-y-6">
                    <div className="border-2 border-dashed border-transparent hover:border-violet-200 p-4 rounded-xl transition-colors">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                        <input type="text" className="w-full rounded-lg border-slate-200 bg-slate-50 shadow-sm p-3 border focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all" placeholder="John Doe" disabled />
                    </div>

                    <div className="border-2 border-dashed border-transparent hover:border-violet-200 p-4 rounded-xl transition-colors">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                        <input type="email" className="w-full rounded-lg border-slate-200 bg-slate-50 shadow-sm p-3 border focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all" placeholder="john@example.com" disabled />
                    </div>

                    <div className="border-2 border-dashed border-transparent hover:border-violet-200 p-4 rounded-xl pt-2 transition-colors">
                        <button className="w-full bg-violet-600 text-white font-bold py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 hover:bg-violet-700 shadow-md shadow-violet-200 transition-all">
                            Subscribe Now <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};