import React from 'react';
import { TrendingUp, DollarSign, Activity, ArrowUpRight, ArrowDownRight, BarChart3, PieChart } from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Analítico</h1>
          <p className="text-slate-500 mt-1">Visão geral de performance e métricas de anúncios.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
          </select>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
            Exportar Relatório
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <DollarSign size={64} />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
              <Activity size={20} />
            </div>
            <h3 className="font-medium text-slate-600">CPA Médio</h3>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-slate-900">R$ 42,50</span>
            <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ArrowDownRight size={14} className="mr-1" /> 12%
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-2">Meta Ads: R$ 38 | Google: R$ 47</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <TrendingUp size={64} />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
              <BarChart3 size={20} />
            </div>
            <h3 className="font-medium text-slate-600">LTV (Life Time Value)</h3>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-slate-900">R$ 1.250</span>
            <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ArrowUpRight size={14} className="mr-1" /> 8%
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-2">Baseado em clientes ativos</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <PieChart size={64} />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <TrendingUp size={20} />
            </div>
            <h3 className="font-medium text-slate-600">ROAS Global</h3>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-slate-900">4.2x</span>
            <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ArrowUpRight size={14} className="mr-1" /> 15%
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-2">Retorno sobre investimento em Ads</p>
        </div>
      </div>

      {/* Comparativo de Criativos */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Comparativo de Criativos</h2>
          <button className="text-sm text-slate-500 hover:text-slate-900 font-medium">Ver todos</button>
        </div>
        <div className="p-0">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-sm font-medium text-slate-500">
                <th className="p-4 pl-6 font-medium">Criativo</th>
                <th className="p-4 font-medium">Plataforma</th>
                <th className="p-4 font-medium">Investimento</th>
                <th className="p-4 font-medium">CPA</th>
                <th className="p-4 font-medium">CTR</th>
                <th className="p-4 pr-6 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-100">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="p-4 pl-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-200 rounded-lg bg-cover bg-center" style={{ backgroundImage: 'url(https://picsum.photos/seed/ad1/100/100)' }}></div>
                    <div>
                      <p className="font-medium text-slate-900">Vídeo Autoridade - Arquétipo Mago</p>
                      <p className="text-xs text-slate-500">Campanha: Lançamento Q3</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-slate-600">Meta Ads</td>
                <td className="p-4 text-slate-900 font-medium">R$ 4.500</td>
                <td className="p-4 text-slate-900 font-medium">R$ 35,20</td>
                <td className="p-4 text-slate-600">3.2%</td>
                <td className="p-4 pr-6 text-right">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                    Escalando
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="p-4 pl-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-200 rounded-lg bg-cover bg-center" style={{ backgroundImage: 'url(https://picsum.photos/seed/ad2/100/100)' }}></div>
                    <div>
                      <p className="font-medium text-slate-900">Carrossel Prova Social</p>
                      <p className="text-xs text-slate-500">Campanha: Evergreen</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-slate-600">Instagram</td>
                <td className="p-4 text-slate-900 font-medium">R$ 2.100</td>
                <td className="p-4 text-slate-900 font-medium">R$ 48,90</td>
                <td className="p-4 text-slate-600">1.8%</td>
                <td className="p-4 pr-6 text-right">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    Observação
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="p-4 pl-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-200 rounded-lg bg-cover bg-center" style={{ backgroundImage: 'url(https://picsum.photos/seed/ad3/100/100)' }}></div>
                    <div>
                      <p className="font-medium text-slate-900">Search - Palavras Fundo de Funil</p>
                      <p className="text-xs text-slate-500">Campanha: Fundo de Funil</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-slate-600">Google Ads</td>
                <td className="p-4 text-slate-900 font-medium">R$ 3.200</td>
                <td className="p-4 text-slate-900 font-medium">R$ 22,10</td>
                <td className="p-4 text-slate-600">8.5%</td>
                <td className="p-4 pr-6 text-right">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                    Escalando
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
