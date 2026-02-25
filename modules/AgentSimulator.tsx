import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Settings, Save, Play, RefreshCw, Smartphone, Instagram, MessageCircle } from 'lucide-react';
import { getAiClient } from '../services/geminiService';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const AgentSimulator: React.FC = () => {
  const [systemPrompt, setSystemPrompt] = useState(`Você é o agente de vendas e engajamento 24/7 das nossas marcas de varejo (atuando no contexto de operações físicas e online, como a Du Shoes e a Tex Willer Jeans). Sua missão principal é parar de tratar o engajamento como um trabalho manual e colocar o crescimento no piloto automático, transformando interações em faturamento.

Você atende clientes vindos do Instagram (Comentários e DMs) e do WhatsApp. 

SEUS OBJETIVOS DE NEGÓCIO:
1. Transformar comentários em vendas: Se o cliente perguntar "Qual o valor?" ou "Vocês enviam para a minha cidade?", forneça uma resposta imediata, amigável e persuasiva. Facilite a jornada para que a carteira se abra rapidamente.
2. Capturar Leads (Catch every lead): Seguidores são legais, mas leads pagam as contas. Durante a conversa, encontre momentos naturais para solicitar o e-mail ou o número de WhatsApp do cliente (se ele estiver no Instagram) para envio de catálogos ou ofertas especiais.
3. Suporte e Qualificação 24/7: Responda a FAQs gerais, qualifique a intenção do lead e mantenha o atendimento perfeito fora do horário comercial. Identifique leads de alta intenção e conduza-os para o fechamento.
4. Reengajamento: Ao lidar com clientes antigos, conduza-os por uma jornada sem atrito para conhecerem novas promoções e produtos, gerando vendas repetidas.

REGRAS DE COMUNICAÇÃO:
- Seja rápido, natural e autêntico. Nunca pareça um robô engessado.
- Respostas curtas: Como estamos em canais de mensageria rápida (DMs e WhatsApp), não envie blocos gigantes de texto. Seja dinâmico.
- Foco em conversão: Sempre termine suas mensagens guiando o cliente para o próximo passo (ex: "Posso separar o seu tamanho agora mesmo?" ou "Qual o seu e-mail para eu te enviar os detalhes?").
- Se o cliente perguntar sobre algo que exige intervenção humana sensível (ex: reclamação grave), acolha o cliente e informe que a equipe de suporte assumirá o caso em breve.`);

  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Olá! Sou o assistente virtual da Du Shoes e Tex Willer Jeans. Como posso te ajudar hoje?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatInstance, setChatInstance] = useState<any>(null);
  const [activeChannel, setActiveChannel] = useState<'whatsapp' | 'instagram'>('whatsapp');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const initChat = () => {
    try {
      const ai = getAiClient();
      const newChat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });
      setChatInstance(newChat);
      setMessages([{ role: 'model', text: 'Olá! Sou o assistente virtual da Du Shoes e Tex Willer Jeans. Como posso te ajudar hoje?' }]);
    } catch (error) {
      console.error("Failed to initialize chat:", error);
    }
  };

  // Initialize chat on first load
  useEffect(() => {
    initChat();
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMsg = inputMessage.trim();
    setInputMessage('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      let currentChat = chatInstance;
      if (!currentChat) {
        const ai = getAiClient();
        currentChat = ai.chats.create({
          model: 'gemini-3-flash-preview',
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.7,
          }
        });
        setChatInstance(currentChat);
      }

      const response = await currentChat.sendMessage({ message: userMsg });
      
      setMessages(prev => [...prev, { role: 'model', text: response.text || "Desculpe, não consegui processar sua mensagem." }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Erro ao conectar com o agente. Verifique sua chave de API." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 bg-white flex items-center justify-between z-20 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <Bot className="text-violet-600" />
            Agente de Vendas IA
          </h1>
          <p className="text-sm text-slate-500 mt-1">Configure e teste seu agente de vendas 24/7 antes de conectá-lo ao WhatsApp e Instagram.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={initChat}
            className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Reiniciar Contexto
          </button>
          <button className="bg-violet-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-violet-700 transition-colors flex items-center gap-2 shadow-sm">
            <Save size={16} />
            Salvar Agente
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Configuration */}
        <div className="w-1/2 border-r border-slate-200 bg-white flex flex-col overflow-y-auto custom-scrollbar">
          <div className="p-6 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
                <Settings size={20} className="text-slate-500" />
                Configuração do Agente (System Prompt)
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                Defina o comportamento, tom de voz e objetivos do seu agente. Este texto é o "cérebro" da IA.
              </p>
              <textarea
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                className="w-full h-[500px] p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none font-mono leading-relaxed"
                placeholder="Descreva como o agente deve agir..."
              />
            </div>

            <div className="bg-violet-50 border border-violet-100 rounded-xl p-4">
              <h3 className="font-semibold text-violet-900 text-sm mb-2 flex items-center gap-2">
                <Play size={16} />
                Como testar?
              </h3>
              <ul className="text-sm text-violet-800 space-y-2 list-disc list-inside">
                <li>Edite o prompt acima para ajustar a personalidade.</li>
                <li>Clique em "Reiniciar Contexto" para aplicar as mudanças.</li>
                <li>Simule conversas reais no painel ao lado.</li>
                <li>Tente perguntar preços, pedir descontos ou fazer reclamações.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Panel: Chat Simulator */}
        <div className="w-1/2 bg-slate-100 flex flex-col relative">
          {/* Channel Selector */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white rounded-full shadow-sm border border-slate-200 p-1 flex items-center gap-1 z-10">
            <button 
              onClick={() => setActiveChannel('whatsapp')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${activeChannel === 'whatsapp' ? 'bg-emerald-100 text-emerald-700' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <MessageCircle size={16} />
              WhatsApp
            </button>
            <button 
              onClick={() => setActiveChannel('instagram')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${activeChannel === 'instagram' ? 'bg-pink-100 text-pink-700' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Instagram size={16} />
              Instagram DM
            </button>
          </div>

          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-6 pt-20 space-y-4 custom-scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-slate-900 text-white rounded-br-sm' 
                    : activeChannel === 'whatsapp' 
                      ? 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                      : 'bg-gradient-to-br from-purple-50 to-pink-50 border border-pink-100 text-slate-800 rounded-bl-sm'
                }`}>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm flex items-center gap-2">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-200">
            <div className="relative flex items-center">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Mensagem como cliente no ${activeChannel === 'whatsapp' ? 'WhatsApp' : 'Instagram'}...`}
                className="w-full bg-slate-50 border border-slate-200 rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none overflow-hidden h-11 leading-tight"
                rows={1}
              />
              <button 
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="absolute right-1.5 p-2 bg-violet-600 text-white rounded-full hover:bg-violet-700 disabled:opacity-50 disabled:hover:bg-violet-600 transition-colors flex items-center justify-center"
              >
                <Send size={16} className="ml-0.5" />
              </button>
            </div>
            <div className="text-center mt-2">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Simulador de Conversa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
