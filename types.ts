export interface Contact {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
  score: number;
  tags: string[];
  status: 'active' | 'inactive' | 'lead';
  avatar?: string;
  lastActive?: string;
}

export interface Deal {
  id: string;
  title: string;
  value: number;
  stage: 'lead' | 'contacted' | 'proposal' | 'negotiation' | 'won' | 'lost';
  contactId: string;
  closingDate?: string;
}

export interface Course {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  category: string;
  progress: number;
}

export interface AutomationNode {
  id: string;
  type: 'trigger' | 'action' | 'condition';
  label: string;
  x: number;
  y: number;
  data?: Record<string, any>;
}

export interface AutomationEdge {
  id: string;
  source: string;
  target: string;
}

export interface Automation {
  id: string;
  name: string;
  nodes: AutomationNode[];
  edges: AutomationEdge[];
  active: boolean;
}

export enum ModuleType {
  DASHBOARD = 'dashboard',
  ARCHETYPE = 'archetype',
  MANYFLOW = 'manyflow',
  INFLUENCE = 'influence',
  CONTENT = 'content',
  AGENT = 'agent',
  AUDIENCE = 'audience',
  PIPELINE = 'pipeline',
  EMAILS = 'emails',
  FORMS = 'forms',
  AUTOMATIONS = 'automations',
  MEMORY = 'memory',
  EDUCATION = 'education',
  SETTINGS = 'settings'
}