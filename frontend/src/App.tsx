import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Code2, Briefcase, ArrowUpRight, Sparkles, Terminal } from 'lucide-react';
import { PROFILE, PROJECTS } from './data/portfolioData';
import { ChatDrawer } from './components/ChatDrawer';

export function App() {
    // État 1 : Contrôle si le tiroir de chat est ouvert ou fermé
    const [isChatOpen, setIsChatOpen] = useState(false);

    // État 2 : Stocke la question pré-remplie quand on clique sur un projet
    const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

    // Fonction utilitaire pour ouvrir le chat avec une question précise
    const openChatWithPrompt = (prompt: string) => {
        setSelectedPrompt(prompt);
        setIsChatOpen(true);
    };

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200">
            {/* 1. BARRE DE NAVIGATION (Navbar) */}
            <header className="sticky top-0 z-30 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-2 font-mono text-sm font-semibold text-white">
                        <Terminal className="h-4 w-4 text-emerald-400" />
                        <span>{PROFILE.name}</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <a
                            href={PROFILE.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
                            aria-label="GitHub"
                        >
                            <Code2 className="h-4 w-4"/>
                            <span>GitHub</span>
                        </a>
                        <a
                            href={PROFILE.linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
                            aria-label="LinkedIn"
                        >
                            <Briefcase className="h-4 w-4"/>
                            <span>LinkedIn</span>
                        </a>

                        <button
                            onClick={() => setIsChatOpen(true)}
                            className="flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400"
                        >
                            <Bot className="h-4 w-4"/>
                            <span>Demander à mon IA</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* 2. CONTENU PRINCIPAL */}
            <main className="mx-auto max-w-5xl px-6 py-16 md:py-24">
                {/* SECTION HERO (Accroche animée) */}
                <motion.section
                    initial={{opacity: 0, y: 16}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.5}}
                    className="max-w-3xl"
                >
                    <div
                        className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {PROFILE.availability}
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                        {PROFILE.role}
                    </h1>

                    <p className="mt-6 text-lg leading-relaxed text-zinc-400">
                        {PROFILE.tagline}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <button
                            onClick={() => setIsChatOpen(true)}
                            className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
                        >
                            <Sparkles className="h-4 w-4" />
                            <span>Discuter avec mon Assistant IA</span>
                        </button>

                        <a
                            href="#projects"
                            className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-5 py-3 text-sm font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
                        >
                            Voir mes architectures
                        </a>
                    </div>
                </motion.section>

                {/* SECTION PROJETS & ARCHITECTURES */}
                <section id="projects" className="mt-24">
                    <div className="mb-8 flex items-end justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-white">Architectures & Projets</h2>
                            <p className="mt-1 text-sm text-zinc-400">
                                Cliquez sur un projet pour interroger l’assistant IA sur ses choix techniques.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {PROJECTS.map((project, index) => (
                            <motion.article
                                key={project.id}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition hover:border-zinc-700 hover:bg-zinc-900/80"
                            >
                                <div>
                                    <h3 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition">
                                        {project.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="mt-6">
                                    {/* Tags techniques */}
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                                            >
                        {tag}
                      </span>
                                        ))}
                                    </div>

                                    {/* Bouton d'action relié au Chat */}
                                    <button
                                        onClick={() => openChatWithPrompt(project.suggestedPrompt)}
                                        className="mt-5 flex w-full items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/60 px-3.5 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
                                    >
                                        <span>Interroger l’IA sur ce projet</span>
                                        <ArrowUpRight className="h-4 w-4" />
                                    </button>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </section>
            </main>

            {/* 3. COMPOSANT ENFANT : LE TIROIR DE CHAT */}
            <ChatDrawer
                isOpen={isChatOpen}
                onClose={() => setIsChatOpen(false)}
                initialPrompt={selectedPrompt}
                onClearInitialPrompt={() => setSelectedPrompt(null)}
            />
        </div>
    );
}

export default App;
