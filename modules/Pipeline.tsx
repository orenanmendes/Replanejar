import React, { useState, useMemo } from 'react';
import { Plus, GripVertical, MoreHorizontal, Pencil, Search, ChevronDown } from 'lucide-react';
import { Deal } from '../types';
import { Button } from '../components/ui/Button';
import { NewDealModal } from '../components/NewDealModal';
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  DropAnimation
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Mapped stages to match the requested visual columns with specific Pingback-like styling
const COLUMNS = [
  { id: 'lead', title: 'NOVA ETAPA', badgeColor: 'bg-slate-200 text-slate-700', bgColor: 'bg-slate-50' },
  { id: 'contacted', title: 'CONTATADO', badgeColor: 'bg-blue-100 text-blue-700', bgColor: 'bg-blue-50/30' },
  { id: 'proposal', title: 'PROPOSTA', badgeColor: 'bg-orange-100 text-orange-700', bgColor: 'bg-orange-50/30' },
  { id: 'won', title: 'WIN', badgeColor: 'bg-emerald-100 text-emerald-700', bgColor: 'bg-emerald-50/50' },
  { id: 'lost', title: 'LOST', badgeColor: 'bg-red-100 text-red-700', bgColor: 'bg-red-50/50' }
];

const INITIAL_DEALS: Deal[] = [
  { id: '1', title: 'Enterprise License', value: 12000, stage: 'lead', contactId: 'Acme Corp', closingDate: '2023-12-01' },
  { id: '2', title: 'Website Redesign', value: 5000, stage: 'lead', contactId: 'DesignStudio' },
  { id: '3', title: 'SEO Audit', value: 1500, stage: 'proposal', contactId: 'WebFlow Inc' },
  { id: '4', title: 'Consulting Retainer', value: 24000, stage: 'proposal', contactId: 'Global Tech' },
  { id: '5', title: 'Mobile App MVP', value: 18000, stage: 'won', contactId: 'StartupX' },
  { id: '6', title: 'Cloud Migration', value: 45000, stage: 'lead', contactId: 'BigData Co' },
];

const dropAnimationConfig: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: { opacity: '0.5' },
    },
  }),
};

export const Pipeline: React.FC = () => {
  const [items, setItems] = useState<Deal[]>(INITIAL_DEALS);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);
  };

  const activeItem = useMemo(() => items.find(i => i.id === activeId), [activeId, items]);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeItem = items.find(i => i.id === activeId);
    const overItem = items.find(i => i.id === overId);
    
    if (!activeItem) return;

    const activeStage = activeItem.stage;
    const isOverContainer = COLUMNS.some(c => c.id === overId);
    const overStage = isOverContainer ? overId : overItem?.stage;

    if (overStage && activeStage !== overStage) {
      setItems((prev) => {
        return prev.map(item => 
          item.id === activeId ? { ...item, stage: overStage as any } : item
        );
      });
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const activeId = active.id as string;
    const overId = over.id as string;

    if (over && activeId !== overId) {
      const oldIndex = items.findIndex((i) => i.id === activeId);
      const newIndex = items.findIndex((i) => i.id === overId);

      if (oldIndex !== -1 && newIndex !== -1) {
          setItems((items) => arrayMove(items, oldIndex, newIndex));
      }
    }
    setActiveId(null);
  };

  const handleCreateDeal = (dealData: any) => {
    const newDeal: Deal = {
        id: Math.random().toString(36).substr(2, 9),
        title: dealData.title,
        contactId: dealData.contactId || 'Unknown',
        value: Number(dealData.value),
        stage: dealData.stage,
        closingDate: dealData.closingDate
    };
    setItems([...items, newDeal]);
  };

  return (
    <div className="h-full flex flex-col p-8 overflow-hidden bg-white">
      {/* Top Header */}
      <div className="flex justify-between items-center mb-8 flex-shrink-0">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 rounded-lg">
                <GripVertical size={20} className="text-slate-500" />
            </div>
            <div>
                 <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                    Pipeline
                 </h1>
                 <div className="flex items-center gap-2 group cursor-pointer">
                    <span className="text-2xl font-bold text-slate-900">Sem título</span>
                    <div className="p-1 rounded-full hover:bg-slate-100 text-slate-400 group-hover:text-slate-600 transition-colors">
                        <Pencil size={16} />
                    </div>
                 </div>
            </div>
        </div>
        
        <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                <Search size={20} />
            </button>
            <Button 
                onClick={() => setIsModalOpen(true)}
                className="bg-slate-900 text-white hover:bg-black border-none rounded-full px-5 py-2.5 flex items-center gap-2 shadow-lg shadow-slate-900/10 font-medium"
            >
              <Plus size={18} />
              Nova oportunidade
              <div className="w-[1px] h-4 bg-white/20 mx-1"></div>
              <ChevronDown size={14} />
            </Button>
        </div>
      </div>

      {/* Kanban Board */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 h-full overflow-x-auto pb-4 items-start custom-scrollbar">
          {COLUMNS.map((col) => {
            const colItems = items.filter(i => i.stage === col.id);
            const totalValue = colItems.reduce((acc, curr) => acc + curr.value, 0);

            return (
              <div key={col.id} className={`w-[340px] flex-shrink-0 flex flex-col h-full rounded-2xl ${col.bgColor} border border-transparent transition-colors`}>
                {/* Column Header */}
                <div className="p-5 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full tracking-wide ${col.badgeColor}`}>
                        {col.title}
                    </span>
                    <div className="flex items-center gap-1">
                        <button className="p-1 text-slate-400 hover:text-slate-600 hover:bg-black/5 rounded transition-colors">
                            <MoreHorizontal size={18} />
                        </button>
                        <button className="p-1 text-slate-400 hover:text-slate-600 hover:bg-black/5 rounded transition-colors">
                            <Plus size={18} />
                        </button>
                    </div>
                  </div>
                  
                  <div className="flex items-end justify-between text-slate-500">
                    <div className="flex flex-col">
                        <span className="text-xs font-medium opacity-70">Total</span>
                        <span className="text-sm font-semibold text-slate-700">{formatCurrency(totalValue)}</span>
                    </div>
                    <span className="text-xs font-medium opacity-70">{colItems.length} oportunidades</span>
                  </div>
                </div>

                {/* Droppable Area */}
                <SortableContext 
                  id={col.id} 
                  items={colItems.map(i => i.id)} 
                  strategy={verticalListSortingStrategy}
                >
                  <div className="flex-1 px-3 pb-3 space-y-3 overflow-y-auto custom-scrollbar">
                    {colItems.map((deal) => (
                      <SortableCard key={deal.id} deal={deal} formatCurrency={formatCurrency} />
                    ))}
                    {colItems.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-slate-300 opacity-50 min-h-[100px]">
                            <div className="w-12 h-1 bg-slate-200 rounded-full mb-2"></div>
                            <div className="w-8 h-1 bg-slate-200 rounded-full"></div>
                        </div>
                    )}
                  </div>
                </SortableContext>
              </div>
            );
          })}
        </div>

        <DragOverlay dropAnimation={dropAnimationConfig}>
          {activeItem ? (
             <div className="transform scale-105 cursor-grabbing w-[320px]">
                <CardContent deal={activeItem} formatCurrency={formatCurrency} isOverlay />
             </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <NewDealModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateDeal}
      />
    </div>
  );
};

const SortableCard: React.FC<{ deal: Deal, formatCurrency: (v: number) => string }> = ({ deal, formatCurrency }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: deal.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="touch-none focus:outline-none">
      <CardContent deal={deal} formatCurrency={formatCurrency} />
    </div>
  );
};

const CardContent: React.FC<{ deal: Deal, formatCurrency: (v: number) => string, isOverlay?: boolean }> = ({ deal, formatCurrency, isOverlay }) => {
  return (
    <div className={`bg-white p-5 rounded-xl border border-slate-200/60 shadow-sm group hover:border-slate-300 hover:shadow-md transition-all ${isOverlay ? 'shadow-xl border-slate-300 rotate-1 cursor-grabbing' : 'cursor-grab active:cursor-grabbing'}`}>
      <div className="flex justify-between items-start mb-2">
         <h4 className="font-semibold text-slate-900 text-sm leading-snug">{deal.title}</h4>
      </div>
      
      <div className="flex flex-col gap-1 mb-4">
        <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
          {deal.contactId}
        </span>
      </div>

      <div className="flex items-center justify-between pt-2">
        <span className="text-xs font-bold text-slate-700 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-md">
            {formatCurrency(deal.value)}
        </span>
        {deal.closingDate && (
            <span className="text-[10px] font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded">
                {new Date(deal.closingDate).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
            </span>
        )}
      </div>
    </div>
  );
};