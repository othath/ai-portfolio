// Équivalent d'un Java Record : public record Project(String id, String title, ...)
export interface Project {
    id: string;
    title: string;
    description: string;
    tags: string[];
    suggestedPrompt: string; // La question envoyée au chat quand on clique sur le projet
}

// Représente un message dans le chatbot (Utilisateur ou IA)
export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant'; // Type strict : ne peut prendre que ces 2 valeurs !
    content: string;
    timestamp: string;
}
