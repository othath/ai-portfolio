import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, Bot, User, Loader2 } from 'lucide-react';
import type {ChatMessage} from '../types/portfolio';
import { SUGGESTED_QUESTIONS } from '../data/portfolioData';

// Les "Props" : les paramètres d'entrée passés par le composant parent (App.tsx)
interface ChatDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    initialPrompt: string | null;
    onClearInitialPrompt: () => void;
}

export function ChatDrawer({
                               isOpen,
                               onClose,
                               initialPrompt,
                               onClearInitialPrompt,
                           }: ChatDrawerProps) {
    // État local : la liste des messages affichés dans la conversation
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: 'welcome',
            role: 'assistant',
            content:
                'Bonjour ! Je suis l’assistant IA de ce portfolio. Posez-moi une question sur son parcours Java/Spring, ses architectures ou ses projets GitHub.',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
    ]);

    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Fait défiler automatiquement vers le bas à chaque nouveau message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    // Si le visiteur clique sur un projet, on envoie automatiquement la question suggérée
    useEffect(() => {
        if (isOpen && initialPrompt) {
            handleSendMessage(initialPrompt);
            onClearInitialPrompt();
        }
    }, [isOpen, initialPrompt]);

    const handleSendMessage = async (textToSend: string) => {
        const trimmed = textToSend.trim();
        if (!trimmed || isLoading) return;

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: trimmed,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            // Appel HTTP vers ton futur backend Spring Boot (/api/chat)
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: trimmed }),
            });

            if (!response.ok) throw new Error('Backend non connecté');

            const data = await response.json();
            const assistantMsg: ChatMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: data.answer,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            setMessages((prev) => [...prev, assistantMsg]);
        } catch {
            // Réponse de secours propre tant que le backend Spring Boot n'est pas encore démarré
            const fallbackMsg: ChatMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content:
                    "Mode démo UI : le front-end React est prêt ! Dès que le backend Spring Boot + MCP sera lancé sur le port 8080, je répondrai en direct via Ollama et vos outils GitHub/LinkedIn.",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            setMessages((prev) => [...prev, fallbackMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Fond sombre flouté derrière le tiroir */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs"
                    />

                    {/* Panneau latéral coulissant avec physique de ressort (Spring) */}
                    <motion.aside
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
                        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl"
                    >
                        {/* En-tête du Chat */}
                        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
                            <div className="flex items-center gap-2.5">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                    <Sparkles className="h-4 w-4" />
                                </div>
                                <div>
                                    <h2 className="text-sm font-semibold text-white">Assistant Portfolio IA</h2>
                                    <p className="text-xs text-zinc-400">Spring AI • MCP • RAG</p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-900 hover:text-white"
                                aria-label="Fermer le chat"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Zone des messages */}
                        <div className="flex-1 space-y-4 overflow-y-auto p-5">
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                                >
                                    <div
                                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                                            msg.role === 'user'
                                                ? 'border-zinc-700 bg-zinc-800 text-zinc-200'
                                                : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                                        }`}
                                    >
                                        {msg.role === 'user' ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                                    </div>
                                    <div
                                        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                                            msg.role === 'user'
                                                ? 'bg-zinc-100 text-zinc-950 font-medium'
                                                : 'border border-zinc-800 bg-zinc-900/80 text-zinc-200'
                                        }`}
                                    >
                                        <p>{msg.content}</p>
                                        <span className="mt-1 block text-[10px] opacity-50">{msg.timestamp}</span>
                                    </div>
                                </motion.div>
                            ))}

                            {/* Indicateur d'étape agentique pendant le chargement */}
                            {isLoading && (
                                <div className="flex items-center gap-2.5 text-xs text-emerald-400">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span>Interrogation du LLM et des outils MCP...</span>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Questions suggérées */}
                        <div className="border-t border-zinc-900 px-5 pt-3 pb-1">
                            <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                                Questions suggérées
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {SUGGESTED_QUESTIONS.map((q) => (
                                    <button
                                        key={q}
                                        onClick={() => handleSendMessage(q)}
                                        className="rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-left text-xs text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Champ de saisie */}
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                handleSendMessage(input);
                            }}
                            className="border-t border-zinc-800 p-4"
                        >
                            <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 focus-within:border-zinc-600">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Posez une question sur son parcours..."
                                    className="flex-1 bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim() || isLoading}
                                    className="rounded-lg bg-emerald-500 p-2 text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-40"
                                >
                                    <Send className="h-4 w-4" />
                                </button>
                            </div>
                        </form>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
