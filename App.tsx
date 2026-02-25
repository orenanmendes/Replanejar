import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './modules/Dashboard';
import { ArchetypeBranding } from './modules/ArchetypeBranding';
import { ManyFlow } from './modules/ManyFlow';
import { InfluenceHub } from './modules/InfluenceHub';
import { ContentPlanner } from './modules/ContentPlanner';
import { AgentSimulator } from './modules/AgentSimulator';
import { Audience } from './modules/Audience';
import { Pipeline } from './modules/Pipeline';
import { Emails } from './modules/Emails';
import { Forms } from './modules/Forms';
import { Automations } from './modules/Automations';
import { Memory } from './modules/Memory';
import { Education } from './modules/Education';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900 selection:bg-violet-100 selection:text-violet-900">
        <Sidebar />
        
        {/* Main Content Area - Generous Padding & Full Width */}
        <main className="flex-1 h-full overflow-hidden flex flex-col relative">
            {/* We remove the inner rounded card wrapper to follow the Linear/Pingback aesthetic of full usage of space */}
            <div className="flex-1 overflow-y-auto">
              {/* Optional: Add a top header/breadcrumb here if needed in future */}
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<div className="h-full"><Dashboard /></div>} />
                <Route path="/archetype" element={<div className="h-full"><ArchetypeBranding /></div>} />
                <Route path="/manyflow" element={<div className="h-full"><ManyFlow /></div>} />
                <Route path="/influence" element={<div className="h-full"><InfluenceHub /></div>} />
                <Route path="/content" element={<div className="h-full"><ContentPlanner /></div>} />
                <Route path="/agent" element={<div className="h-full"><AgentSimulator /></div>} />
                <Route path="/audience" element={<div className="h-full"><Audience /></div>} />
                <Route path="/pipeline" element={<div className="h-full"><Pipeline /></div>} />
                <Route path="/emails" element={<div className="h-full"><Emails /></div>} />
                <Route path="/forms" element={<div className="h-full"><Forms /></div>} />
                <Route path="/automations" element={<div className="h-full"><Automations /></div>} />
                <Route path="/memory" element={<div className="h-full"><Memory /></div>} />
                <Route path="/education" element={<div className="h-full"><Education /></div>} />
                <Route path="*" element={<div className="p-10 text-slate-500">Module not found</div>} />
              </Routes>
            </div>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;