import React, { useState, useCallback, useRef } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap, 
  addEdge, 
  applyNodeChanges, 
  applyEdgeChanges, 
  Node, 
  Edge,
  Handle,
  Position,
  Connection,
  ReactFlowProvider
} from 'reactflow';
import 'reactflow/dist/style.css';
import { 
  Clock, 
  Play, 
  Save, 
  Settings, 
  Instagram, 
  MessageSquare, 
  Zap, 
  Filter, 
  ChevronRight,
  Plus,
  X
} from 'lucide-react';

// Custom Nodes

// 1. Starting Step (Trigger)
const TriggerNode = ({ data }: any) => (
  <div className="bg-white border-2 border-slate-200 rounded-xl shadow-sm w-64 overflow-hidden transition-all hover:border-slate-300 hover:shadow-md">
    <div className="p-3 flex items-center gap-3">
      <div className="bg-slate-100 p-2 rounded-lg">
        <Zap size={18} className="text-slate-600" />
      </div>
      <div>
        <div className="font-semibold text-slate-800 text-sm">Starting Step</div>
        <div className="text-xs text-slate-500 mt-0.5">{data.title || 'User Comments on Post'}</div>
      </div>
    </div>
    <Handle type="source" position={Position.Right} className="w-3 h-3 bg-slate-400 border-2 border-white" />
  </div>
);

// 2. Message Node (Action)
const MessageNode = ({ data }: any) => (
  <div className="bg-white border border-slate-200 rounded-xl shadow-sm w-72 overflow-hidden transition-all hover:shadow-md">
    <Handle type="target" position={Position.Left} className="w-3 h-3 bg-slate-400 border-2 border-white" />
    
    {/* Header */}
    <div className="bg-gradient-to-r from-pink-500 to-purple-500 px-3 py-2 flex items-center gap-2">
      <Instagram size={16} className="text-white" />
      <span className="font-semibold text-white text-sm">Instagram</span>
    </div>
    
    {/* Content */}
    <div className="p-3 bg-slate-50">
      <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-sm shadow-sm text-sm text-slate-700 relative">
        {data.description || 'Hey there! Thanks for commenting. Here is the link you asked for 👇'}
      </div>
    </div>

    {/* Buttons */}
    <div className="border-t border-slate-100 bg-white p-2 space-y-2">
      {data.buttons ? data.buttons.map((btn: any, idx: number) => (
        <div key={idx} className="relative">
          <button className="w-full py-2 px-3 bg-white border border-slate-200 rounded-lg text-sm font-medium text-blue-600 hover:bg-slate-50 transition-colors text-center">
            {btn.label}
          </button>
          <Handle 
            type="source" 
            position={Position.Right} 
            id={`btn-${idx}`} 
            className="w-3 h-3 bg-blue-500 border-2 border-white absolute top-1/2 -right-3.5 -translate-y-1/2" 
          />
        </div>
      )) : (
        <div className="relative">
          <button className="w-full py-2 px-3 bg-white border border-slate-200 rounded-lg text-sm font-medium text-blue-600 hover:bg-slate-50 transition-colors text-center">
            {data.buttonLabel || 'Click Here'}
          </button>
          <Handle 
            type="source" 
            position={Position.Right} 
            id="btn-0" 
            className="w-3 h-3 bg-blue-500 border-2 border-white absolute top-1/2 -right-3.5 -translate-y-1/2" 
          />
        </div>
      )}
      <button className="w-full py-2 px-3 bg-slate-50 border border-slate-200 border-dashed rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-100 transition-colors text-center flex items-center justify-center gap-1">
        <Plus size={14} /> Add Button
      </button>
    </div>
    
    {/* Default Next Step Handle */}
    <div className="bg-slate-50 p-2 border-t border-slate-100 flex justify-center relative">
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Next Step</span>
      <Handle type="source" position={Position.Right} id="next" className="w-3 h-3 bg-slate-400 border-2 border-white absolute top-1/2 -right-1.5 -translate-y-1/2" />
    </div>
  </div>
);

// 3. Smart Delay Node
const DelayNode = ({ data }: any) => (
  <div className="bg-white border border-slate-200 rounded-xl shadow-sm w-48 overflow-hidden transition-all hover:shadow-md flex items-center">
    <Handle type="target" position={Position.Left} className="w-3 h-3 bg-slate-400 border-2 border-white" />
    <div className="bg-amber-100 p-3 flex items-center justify-center self-stretch">
      <Clock size={18} className="text-amber-600" />
    </div>
    <div className="p-3 flex-1">
      <div className="font-semibold text-slate-800 text-sm">Smart Delay</div>
      <div className="text-xs text-slate-500 mt-0.5">{data.title || 'Wait 1 day'}</div>
    </div>
    <Handle type="source" position={Position.Right} className="w-3 h-3 bg-slate-400 border-2 border-white" />
  </div>
);

// 4. Condition Node
const ConditionNode = ({ data }: any) => (
  <div className="bg-white border border-slate-200 rounded-xl shadow-sm w-56 overflow-hidden transition-all hover:shadow-md">
    <Handle type="target" position={Position.Left} className="w-3 h-3 bg-slate-400 border-2 border-white" />
    <div className="bg-purple-50 p-2 border-b border-purple-100 flex items-center gap-2">
      <Filter size={14} className="text-purple-600" />
      <span className="font-semibold text-purple-900 text-xs uppercase tracking-wider">Condition</span>
    </div>
    <div className="p-3">
      <div className="text-sm font-medium text-slate-800">{data.title || 'Tag is "Lead"'}</div>
    </div>
    <div className="border-t border-slate-100">
      <div className="p-2 border-b border-slate-100 relative flex items-center justify-between">
        <span className="text-xs font-semibold text-emerald-600">Yes</span>
        <Handle type="source" position={Position.Right} id="true" className="w-3 h-3 bg-emerald-500 border-2 border-white absolute top-1/2 -right-1.5 -translate-y-1/2" />
      </div>
      <div className="p-2 relative flex items-center justify-between">
        <span className="text-xs font-semibold text-rose-600">No</span>
        <Handle type="source" position={Position.Right} id="false" className="w-3 h-3 bg-rose-500 border-2 border-white absolute top-1/2 -right-1.5 -translate-y-1/2" />
      </div>
    </div>
  </div>
);

const nodeTypes = {
  trigger: TriggerNode,
  message: MessageNode,
  delay: DelayNode,
  condition: ConditionNode,
};

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'trigger',
    position: { x: 50, y: 250 },
    data: { title: 'User Comments on Post' },
  },
  {
    id: '2',
    type: 'message',
    position: { x: 400, y: 200 },
    data: { 
      description: 'Hey there! Thanks for commenting. Here is the link to the exclusive material you asked for 👇',
      buttons: [{ label: 'Access Material' }]
    },
  },
  {
    id: '3',
    type: 'delay',
    position: { x: 800, y: 250 },
    data: { title: 'Wait 24 hours' },
  },
  {
    id: '4',
    type: 'condition',
    position: { x: 1100, y: 220 },
    data: { title: 'Clicked on Link?' },
  },
  {
    id: '5',
    type: 'message',
    position: { x: 1450, y: 100 },
    data: { 
      description: 'Awesome! I saw you accessed the material. What did you think?',
      buttons: [{ label: 'Loved it!' }, { label: 'Need help' }]
    },
  },
  {
    id: '6',
    type: 'message',
    position: { x: 1450, y: 400 },
    data: { 
      description: 'Hey, I noticed you haven\'t accessed the material yet. Did you have any issues?',
      buttons: [{ label: 'Access Now' }]
    },
  }
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e2-3', source: '2', sourceHandle: 'btn-0', target: '3', type: 'smoothstep', style: { stroke: '#3b82f6', strokeWidth: 2 } },
  { id: 'e3-4', source: '3', target: '4', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e4-5', source: '4', sourceHandle: 'true', target: '5', type: 'smoothstep', style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e4-6', source: '4', sourceHandle: 'false', target: '6', type: 'smoothstep', style: { stroke: '#f43f5e', strokeWidth: 2 } },
];

const FlowBuilder = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  const onNodesChange = useCallback((changes: any) => setNodes((nds) => applyNodeChanges(changes, nds)), []);
  const onEdgesChange = useCallback((changes: any) => setEdges((eds) => applyEdgeChanges(changes, eds)), []);
  const onConnect = useCallback((params: Connection) => setEdges((eds) => addEdge({ ...params, type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } }, eds)), []);

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type || !reactFlowInstance) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });
      
      let defaultData: any = { title: 'New Step', description: 'Configure this step' };
      if (type === 'trigger') defaultData = { title: 'User Comments on Post' };
      if (type === 'message') defaultData = { description: 'Enter your message here...', buttons: [{ label: 'Button' }] };
      if (type === 'delay') defaultData = { title: 'Wait 1 day' };
      if (type === 'condition') defaultData = { title: 'Tag is "Lead"' };

      const newNode = {
        id: `node_${Date.now()}`,
        type,
        position,
        data: defaultData,
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance]
  );

  const onNodeClick = (_: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  };

  const onPaneClick = () => {
    setSelectedNode(null);
  };

  const updateNodeData = (key: string, value: string) => {
    if (!selectedNode) return;
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === selectedNode.id) {
          node.data = { ...node.data, [key]: value };
        }
        return node;
      })
    );
    setSelectedNode((prev) => prev ? { ...prev, data: { ...prev.data, [key]: value } } : null);
  };

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Sidebar Tools */}
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col z-10 shadow-sm">
        <div className="p-4 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800 text-sm uppercase tracking-wider">Steps</h3>
          <p className="text-xs text-slate-500 mt-1">Drag and drop to build</p>
        </div>
        <div className="p-4 space-y-3">
          
          <div 
            className="p-3 border border-slate-200 bg-white rounded-xl cursor-grab active:cursor-grabbing flex items-center gap-3 hover:shadow-sm hover:border-slate-300 transition-all"
            onDragStart={(e) => onDragStart(e, 'trigger')}
            draggable
          >
            <div className="bg-slate-100 p-2 rounded-lg">
              <Zap size={18} className="text-slate-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">Starting Step</div>
              <div className="text-xs text-slate-500">Trigger automation</div>
            </div>
          </div>
          
          <div 
            className="p-3 border border-slate-200 bg-white rounded-xl cursor-grab active:cursor-grabbing flex items-center gap-3 hover:shadow-sm hover:border-slate-300 transition-all"
            onDragStart={(e) => onDragStart(e, 'message')}
            draggable
          >
            <div className="bg-pink-100 p-2 rounded-lg">
              <Instagram size={18} className="text-pink-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">Instagram</div>
              <div className="text-xs text-slate-500">Send a message</div>
            </div>
          </div>

          <div 
            className="p-3 border border-slate-200 bg-white rounded-xl cursor-grab active:cursor-grabbing flex items-center gap-3 hover:shadow-sm hover:border-slate-300 transition-all"
            onDragStart={(e) => onDragStart(e, 'delay')}
            draggable
          >
            <div className="bg-amber-100 p-2 rounded-lg">
              <Clock size={18} className="text-amber-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">Smart Delay</div>
              <div className="text-xs text-slate-500">Wait before next step</div>
            </div>
          </div>

          <div 
            className="p-3 border border-slate-200 bg-white rounded-xl cursor-grab active:cursor-grabbing flex items-center gap-3 hover:shadow-sm hover:border-slate-300 transition-all"
            onDragStart={(e) => onDragStart(e, 'condition')}
            draggable
          >
            <div className="bg-purple-100 p-2 rounded-lg">
              <Filter size={18} className="text-purple-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">Condition</div>
              <div className="text-xs text-slate-500">Split flow based on rules</div>
            </div>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="bottom-right"
        >
          <Background color="#cbd5e1" gap={16} size={2} />
          <Controls className="bg-white border border-slate-200 shadow-sm rounded-lg" />
          <MiniMap className="border border-slate-200 rounded-lg shadow-sm" nodeColor="#e2e8f0" maskColor="rgba(248, 250, 252, 0.7)" />
        </ReactFlow>
      </div>

      {/* Properties Panel */}
      {selectedNode && (
        <div className="w-80 bg-white border-l border-slate-200 flex flex-col z-10 shadow-sm overflow-y-auto">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white">
            <h3 className="font-semibold text-slate-800">Edit Step</h3>
            <button onClick={() => setSelectedNode(null)} className="text-slate-400 hover:text-slate-600">
              <X size={18} />
            </button>
          </div>
          <div className="p-5 space-y-5">
            {selectedNode.type !== 'message' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Title</label>
                <input 
                  type="text" 
                  value={selectedNode.data.title || ''}
                  onChange={(e) => updateNodeData('title', e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}
            
            {(selectedNode.type === 'message' || selectedNode.type === 'trigger') && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Message Content</label>
                <textarea 
                  value={selectedNode.data.description || ''}
                  onChange={(e) => updateNodeData('description', e.target.value)}
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            )}

            {selectedNode.type === 'message' && (
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h4 className="text-sm font-medium text-slate-800">Buttons</h4>
                {selectedNode.data.buttons?.map((btn: any, idx: number) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input 
                      type="text" 
                      value={btn.label}
                      onChange={(e) => {
                        const newBtns = [...selectedNode.data.buttons];
                        newBtns[idx].label = e.target.value;
                        updateNodeData('buttons', newBtns as any);
                      }}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button 
                      onClick={() => {
                        const newBtns = selectedNode.data.buttons.filter((_: any, i: number) => i !== idx);
                        updateNodeData('buttons', newBtns as any);
                      }}
                      className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button 
                  onClick={() => {
                    const newBtns = [...(selectedNode.data.buttons || []), { label: 'New Button' }];
                    updateNodeData('buttons', newBtns as any);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-slate-200 border-dashed rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <Plus size={14} /> Add Button
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const ManyFlow: React.FC = () => {
  return (
    <div className="h-full flex flex-col bg-slate-50">
      <div className="px-6 py-4 border-b border-slate-200 bg-white flex items-center justify-between z-20 shadow-sm relative">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
            <span>Automations</span>
            <ChevronRight size={12} />
            <span className="text-slate-900 font-medium">Instagram Lead Gen</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">ManyFlow Builder</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-slate-500 hover:text-slate-900 p-2 rounded-lg hover:bg-slate-100 transition-colors">
            <Settings size={20} />
          </button>
          <div className="h-6 w-px bg-slate-200 mx-1"></div>
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center gap-2">
            <Save size={16} />
            Save Draft
          </button>
          <button className="bg-slate-900 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-sm">
            <Play size={16} />
            Publish Flow
          </button>
        </div>
      </div>
      
      <ReactFlowProvider>
        <FlowBuilder />
      </ReactFlowProvider>
    </div>
  );
};
