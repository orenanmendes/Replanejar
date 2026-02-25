import React from 'react';
import { Users, Search, Filter, Plus, ExternalLink } from 'lucide-react';

const mockInfluencers = [
  { id: 1, name: 'Ana Silva', handle: '@anasilva.mkt', niche: 'Marketing', archetype: 'O Mago', cost: 1500, status: 'Ativa', roi: 3.2 },
  { id: 2, name: 'Carlos Tech', handle: '@carlostech', niche: 'Tecnologia', archetype: 'O Sábio', cost: 2200, status: 'Planejada', roi: 0 },
  { id: 3, name: 'Marina Lifestyle', handle: '@marina.life', niche: 'Lifestyle', archetype: 'O Amante', cost: 800, status: 'Concluída', roi: 1.5 },
  { id: 4, name: 'Pedro Empreende', handle: '@pedro.biz', niche: 'Negócios', archetype: 'O Herói', cost: 3500, status: 'Ativa', roi: 4.8 },
];

export const InfluenceHub: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
            <Users className="text-blue-500" />
            Influence Hub
          </h1>
          <p className="text-slate-500 mt-1">Gestão de parceiros e campanhas de influência.</p>
        </div>
        <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2">
          <Plus size={16} />
          Novo Parceiro
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Buscar parceiro..." 
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
            <Filter size={16} />
            Filtros
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-200 text-xs uppercase tracking-wider font-semibold text-slate-500">
                <th className="p-4 pl-6">Nome / Handle</th>
                <th className="p-4">Nicho</th>
                <th className="p-4">Arquétipo</th>
                <th className="p-4">Custo (R$)</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6 text-right">ROI</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-100">
              {mockInfluencers.map((inf) => (
                <tr key={inf.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                        {inf.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{inf.name}</p>
                        <a href="#" className="text-xs text-blue-500 hover:underline flex items-center gap-1">
                          {inf.handle} <ExternalLink size={10} />
                        </a>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-slate-600">{inf.niche}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {inf.archetype}
                    </span>
                  </td>
                  <td className="p-4 text-slate-900 font-medium">
                    {inf.cost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      inf.status === 'Ativa' ? 'bg-emerald-100 text-emerald-800' :
                      inf.status === 'Planejada' ? 'bg-blue-100 text-blue-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                      {inf.status}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right font-medium text-slate-900">
                    {inf.roi > 0 ? `${inf.roi}x` : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
