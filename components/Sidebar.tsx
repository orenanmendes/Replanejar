import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard,
  Sparkles,
  GitBranch,
  Users,
  Calendar,
  Bot,
  KanbanSquare, 
  Mail, 
  FileText, 
  Workflow, 
  Brain, 
  GraduationCap, 
  Settings,
  HelpCircle,
  LogOut,
  ChevronDown
} from 'lucide-react';
import { ModuleType } from '../types';

export const Sidebar: React.FC = () => {
  const navItems = [
    { type: ModuleType.DASHBOARD, icon: LayoutDashboard, label: 'Dashboard' },
    { type: ModuleType.ARCHETYPE, icon: Sparkles, label: 'Arquétipo' },
    { type: ModuleType.MANYFLOW, icon: GitBranch, label: 'ManyFlow' },
    { type: ModuleType.INFLUENCE, icon: Users, label: 'Influenciadores' },
    { type: ModuleType.CONTENT, icon: Calendar, label: 'Conteúdo' },
    { type: ModuleType.AGENT, icon: Bot, label: 'Agente IA' },
    { type: ModuleType.AUDIENCE, icon: Users, label: 'Audiência' },
    { type: ModuleType.PIPELINE, icon: KanbanSquare, label: 'Pipeline' },
    { type: ModuleType.EMAILS, icon: Mail, label: 'Emails' },
    { type: ModuleType.FORMS, icon: FileText, label: 'Formulários' },
    { type: ModuleType.MEMORY, icon: Brain, label: 'Memória' },
    { type: ModuleType.EDUCATION, icon: GraduationCap, label: 'Educação' },
  ];

  return (
    <aside className="w-64 bg-white h-screen flex flex-col flex-shrink-0 font-sans border-r border-slate-200 z-20">
      {/* Header / Logo */}
      <div className="px-6 pt-6 pb-4">
        <h1 className="font-bold text-2xl text-slate-900 tracking-tight mb-6">Replanejar CRM</h1>
        
        {/* Main CTA - Styled like reference */}
        <button className="w-full group relative flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white px-4 py-2.5 rounded-lg transition-all shadow-md hover:shadow-lg">
          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-orange-500 to-purple-600 opacity-0 group-hover:opacity-100 blur transition-opacity duration-500 -z-10"></div>
          <GitBranch size={16} className="text-orange-400" />
          <span className="font-medium text-sm">Nova automação</span>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto custom-scrollbar py-2">
        <div className="px-3 mb-2 mt-2 flex items-center gap-2 text-slate-500 hover:text-slate-800 cursor-pointer">
          <span className="text-sm font-medium">Home</span>
        </div>
        
        {navItems.map((item) => (
          <NavLink
            key={item.type}
            to={`/${item.type}`}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 group
              ${isActive 
                ? 'bg-slate-50 text-slate-900 font-semibold' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium'}
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon size={18} className={`transition-colors ${isActive ? 'text-slate-900' : 'text-slate-400 group-hover:text-slate-600'}`} />
                <span>{item.label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-slate-900"></div>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer / Profile */}
      <div className="p-3 mt-auto bg-white border-t border-slate-100">
         <div className="px-3 py-2 space-y-3 mb-2">
             <div className="flex items-center gap-3 text-slate-500 hover:text-slate-900 cursor-pointer text-sm font-medium">
                <Settings size={16} />
                <span>Configurações</span>
             </div>
             <div className="flex items-center gap-3 text-slate-500 hover:text-slate-900 cursor-pointer text-sm font-medium">
                <HelpCircle size={16} />
                <span>Central de ajuda</span>
             </div>
         </div>

        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors text-left group">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 border border-slate-300">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">John Doe</p>
            <p className="text-xs text-slate-500 truncate">john@example.com</p>
          </div>
          <ChevronDown size={14} className="text-slate-400 group-hover:text-slate-600" />
        </button>
      </div>
    </aside>
  );
};