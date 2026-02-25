import React, { useState, useCallback, useRef } from 'react';
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  MarkerType,
  Handle,
  Position,
  NodeProps,
  ReactFlowProvider,
  Node
} from 'reactflow';
import { 
  Play, 
  Mail, 
  Clock, 
  Split, 
  MoreHorizontal, 
  Zap,
  MousePointerClick,
  Plus,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { Button } from '../components/ui/Button';

// --- Custom Nodes Components (Minimalist Style) ---

const MinimalNode = ({ children, icon: Icon, color, title, sub, selected }: any) => (
  <div className={`bg-white min-w-[260px] rounded-2xl border transition-all shadow-sm group ${selected ? 'border-slate-900 ring-1 ring-slate-900 shadow-md' : 'border-slate-200 hover:border-slate-300 hover:shadow-md'}`}>
    <div className="p-4 flex items-start gap-4">
      <div className={`p-2.5 rounded-xl ${color} bg-opacity-10 text-opacity-100 shadow-sm border border-transparent`}>
         {/* Using the color for text and a light bg */}
         <Icon size={20} className={color.replace('bg-', 'text-').replace('10', '600')} style={{ color: 'inherit' }} /> 
      </div>
      <div className="flex-1 min-w-0 pt-0.5">
        <div className="font-semibold text-slate-900 text-sm truncate">{title}</div>
        <div className="text-xs text-slate-500 font-medium truncate mt-0.5">{sub}</div>
      </div>
      <button className="text-slate-300 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
        <MoreHorizontal size={16} />
      </button>
    </div>
    {children}
  </div>
);

const TriggerNode = ({ data, selected }: NodeProps) => (
  <MinimalNode title="Gatilho" sub={data.label} icon={Zap} color="text-orange-600 bg-orange-50" selected={selected}>
    <Handle type="source" position={Position.Bottom} className="!bg-slate-900 !w-3 !h-3 !border-2 !border-white !-bottom-1.5" />
  </MinimalNode>
);

const ActionNode = ({ data, selected }: NodeProps) => (
  <MinimalNode title="Ação de Email" sub={data.label} icon={Mail} color="text-blue-600 bg-blue-50" selected={selected}>
    <Handle type="target" position={Position.Top} className="!bg-slate-300 !w-3 !h-3 !border-2 !border-white !-top-1.5" />
    <Handle type="source" position={Position.Bottom} className="!bg-slate-900 !w-3 !h-3 !border-2 !border-white !-bottom-1.5" />
  </MinimalNode>
);

const DelayNode = ({ data, selected }: NodeProps) => (
  <MinimalNode title="Espera" sub={data.label} icon={Clock} color="text-amber-600 bg-amber-50" selected={selected}>
    <Handle type="target" position={Position.Top} className="!bg-slate-300 !w-3 !h-3 !border-2 !border-white !-top-1.5" />
    <Handle type="source" position={Position.Bottom} className="!bg-slate-900 !w-3 !h-3 !border-2 !border-white !-bottom-1.5" />
  </MinimalNode>
);

const ConditionNode = ({ data, selected }: NodeProps) => (
  <MinimalNode title="Condição" sub={data.label} icon={Split} color="text-purple-600 bg-purple-50" selected={selected}>
    <Handle type="target" position={Position.Top} className="!bg-slate-300 !w-3 !h-3 !border-2 !border-white !-top-1.5" />
    
    <div className="flex border-t border-slate-100 mt-2">
      <div className="flex-1 py-3 text-center border-r border-slate-100 relative hover:bg-emerald-50/50 transition-colors rounded-bl-2xl">
        <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
            <CheckCircle2 size={12} /> Sim
        </div>
        <Handle type="source" id="true" position={Position.Bottom} className="!bg-emerald-500 !w-2.5 !h-2.5 !border-2 !border-white !-bottom-1.5 !left-1/2" />
      </div>
      <div className="flex-1 py-3 text-center relative hover:bg-red-50/50 transition-colors rounded-br-2xl">
        <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-red-500 uppercase tracking-wider">
            <XCircle size={12} /> Não
        </div>
        <Handle type="source" id="false" position={Position.Bottom} className="!bg-red-500 !w-2.5 !h-2.5 !border-2 !border-white !-bottom-1.5 !left-1/2" />
      </div>
    </div>
  </MinimalNode>
);

const nodeTypes = {
  trigger: TriggerNode,
  action: ActionNode,
  delay: DelayNode,
  condition: ConditionNode,
};

// --- Initial Data ---

const initialNodes: Node[] = [
  { id: '1', type: 'trigger', position: { x: 400, y: 50 }, data: { label: 'Formulário Enviado' } },
  { id: '2', type: 'delay', position: { x: 400, y: 200 }, data: { label: 'Esperar 5 Minutos' } },
  { id: '3', type: 'action', position: { x: 400, y: 350 }, data: { label: 'Email de Boas-vindas' } },
  { id: '4', type: 'condition', position: { x: 400, y: 500 }, data: { label: 'Clicou no Link?' } },
  { id: '5', type: 'action', position: { x: 250, y: 680 }, data: { label: 'Enviar Oferta' } },
  { id: '6', type: 'delay', position: { x: 550, y: 680 }, data: { label: 'Esperar 2 Dias' } },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', type: 'smoothstep', animated: true, style: { stroke: '#cbd5e1' } },
  { id: 'e2-3', source: '2', target: '3', type: 'smoothstep', style: { stroke: '#cbd5e1' } },
  { id: 'e3-4', source: '3', target: '4', type: 'smoothstep', style: { stroke: '#cbd5e1' } },
  { id: 'e4-5', source: '4', target: '5', sourceHandle: 'true', type: 'smoothstep', label: 'Sim', style: { stroke: '#10b981' } },
  { id: 'e4-6', source: '4', target: '6', sourceHandle: 'false', type: 'smoothstep', label: 'Não', style: { stroke: '#ef4444' } },
];

// --- Main Component ---

export const Automations: React.FC = () => {
  return (
    <ReactFlowProvider>
      <AutomationFlow />
    </ReactFlowProvider>
  );
};

const AutomationFlow: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);

  const onConnect = useCallback((params: Connection) => {
    setEdges((eds) => addEdge({ 
      ...params, 
      type: 'smoothstep', 
      animated: true,
      style: { stroke: '#94a3b8', strokeWidth: 1.5 } 
    }, eds));
  }, [setEdges]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (typeof type === 'undefined' || !type) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      let label = 'Novo Nó';
      if (type === 'action') label = 'Enviar Email';
      if (type === 'delay') label = 'Esperar 1 Dia';
      if (type === 'condition') label = 'Verificar Propriedade';

      const newNode: Node = {
        id: Math.random().toString(36).substr(2, 9),
        type,
        position,
        data: { label },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes],
  );

  return (
    <div className="flex h-full">
      {/* Node Palette / Sidebar */}
      <div className="w-72 bg-white border-r border-slate-200 flex flex-col z-10 shadow-[4px_0_24px_-12px_rgba(0,0,0,0.05)]">
        <div className="p-6 border-b border-slate-100">
          <h2 className="font-bold text-lg text-slate-900 tracking-tight">Workflow Builder</h2>
          <p className="text-slate-500 text-sm mt-1">Arraste para adicionar lógica.</p>
        </div>
        
        <div className="p-5 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Elementos</h3>
          <DraggableNode type="trigger" icon={Zap} color="text-orange-600 bg-orange-50" label="Gatilho" />
          <DraggableNode type="action" icon={Mail} color="text-blue-600 bg-blue-50" label="Ação" />
          <DraggableNode type="delay" icon={Clock} color="text-amber-600 bg-amber-50" label="Espera" />
          <DraggableNode type="condition" icon={Split} color="text-purple-600 bg-purple-50" label="Condição" />
        </div>

        <div className="mt-auto p-5 border-t border-slate-100 bg-slate-50/50">
           <Button className="w-full bg-slate-900 hover:bg-black text-white">
             <Plus size={16} className="mr-2" /> Salvar Automação
           </Button>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 h-full bg-[#f8fafc]" ref={reactFlowWrapper}>
        <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-500">
            Modo de Edição • Salvo há 2m
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          defaultEdgeOptions={{ type: 'smoothstep', markerEnd: { type: MarkerType.ArrowClosed, color: '#94a3b8' } }}
          fitView
        >
          <Background color="#cbd5e1" gap={20} size={1} />
          <Controls className="bg-white shadow-lg border border-slate-200 rounded-lg overflow-hidden !m-4" />
        </ReactFlow>
      </div>
    </div>
  );
};

const DraggableNode = ({ type, icon: Icon, color, label }: { type: string, icon: any, color: string, label: string }) => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div 
      className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-400 hover:shadow-md cursor-grab active:cursor-grabbing transition-all group"
      onDragStart={(event) => onDragStart(event, type)}
      draggable
    >
      <div className={`p-2 rounded-lg ${color} bg-opacity-20`}>
        <Icon size={16} className={color.split(' ')[0]} />
      </div>
      <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900">{label}</span>
      <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
      </div>
    </div>
  );
};
