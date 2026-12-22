import type {Project} from '../types/portfolio';

export const PROFILE = {
    name: 'Ton Nom',
    role: 'Software & AI Systems Engineer',
    tagline: 'Conception d’architectures distribuées résilientes (Java, Spring, Kafka) et de systèmes agentiques en production (RAG, MCP).',
    availability: 'Disponible pour des opportunités Architecture & AI Engineering',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
};

export const PROJECTS: Project[] = [
    {
        id: 'ai-portfolio-mcp',
        title: 'Portfolio Agentique & Serveur MCP',
        description:
            'Architecture propre couplant un orchestrateur Spring AI, une inférence locale Ollama et un serveur MCP pour interroger dynamiquement mes dépôts GitHub et mon parcours.',
        tags: ['Java 21', 'Spring AI', 'MCP', 'React', 'Ollama'],
        suggestedPrompt: 'Explique-moi l’architecture MCP et Spring AI derrière ce portfolio.',
    },
    {
        id: 'event-driven-rag',
        title: 'Assistant d’Incidents Event-Driven (Kafka + RAG)',
        description:
            'Pipeline asynchrone ingérant les erreurs applicatives via Kafka, interrogeant une base vectorielle hybride (pgvector + BM25) et proposant un diagnostic sourcé.',
        tags: ['Apache Kafka', 'Spring Boot', 'pgvector', 'Hybrid RAG'],
        suggestedPrompt: 'Comment fonctionne le pipeline Kafka et recherche hybride sur ce projet ?',
    },
    {
        id: 'distributed-core',
        title: 'Microservices Haute Disponibilité',
        description:
            'Conception de services backend transactionnels avec gestion d’événements, résilience, observabilité et déploiement conteneurisé.',
        tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'CI/CD'],
        suggestedPrompt: 'Quelles sont ses compétences principales en architecture Java et Spring ?',
    },
];

export const SUGGESTED_QUESTIONS: string[] = [
    'Résume son profil Java, Spring et Kafka en 3 points.',
    'Quels sont ses derniers projets sur GitHub ?',
    'Comment fonctionne l’assistant IA de ce portfolio ?',
];
