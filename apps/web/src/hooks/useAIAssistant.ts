import { useState, useCallback, useRef, useEffect } from 'react';
import { events } from '@/lib/gtag';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Language } from '@/contexts/LanguageContext';

export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
}

const WELCOME_MESSAGES: Record<Language, string> = {
    es: '¡Hola! Soy el asistente de Claude Academy. Todavía no tengo un motor de IA propio conectado acá, pero preguntame igual: te voy a señalar la wiki de "Experto en IA" o la forma de contactar a Braian directo.\n\n¿En qué te puedo orientar?',
    en: 'Hi! I\'m the Claude Academy assistant. I don\'t have my own AI backend wired up here yet, but ask away — I\'ll point you to the "AI Expert" wiki or to contacting Braian directly.\n\nHow can I help?',
    pt: 'Olá! Sou o assistente da Claude Academy. Ainda não tenho um motor de IA próprio conectado aqui, mas pergunte do mesmo jeito: vou te indicar a wiki de "Especialista em IA" ou a forma de entrar em contato direto com o Braian.\n\nEm que posso te orientar?',
};

// This chat has no live AI backend yet — the previous one lived entirely on
// EducacionIT's n8n infrastructure, which isn't ours to keep calling. Replies
// are a static pointer to real resources (wiki, contact) until a backend of
// our own is wired up.
const STATIC_REPLY: Record<Language, string> = {
    es: 'Buena pregunta. Por ahora soy una demo visual sin motor de IA propio conectado: no puedo responder eso en vivo. Mirá la wiki de "Experto en IA" (sección Mundo Claude) para los temas de Claude, o escribime directo y te respondo yo. [ACTION:CONTACT]',
    en: "Good question. For now I'm a visual demo without a live AI backend, so I can't answer that directly. Check the \"AI Expert\" wiki (Mundo Claude section) for Claude-related topics, or reach out directly and I'll reply myself. [ACTION:CONTACT]",
    pt: 'Boa pergunta. Por enquanto sou uma demo visual sem motor de IA próprio conectado: não consigo responder isso em tempo real. Confira a wiki de "Especialista em IA" (seção Mundo Claude) para os temas do Claude, ou me escreva direto que eu mesmo respondo. [ACTION:CONTACT]',
};

export function useAIAssistant() {
    const { lang } = useLanguage();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const hasInitialized = useRef(false);
    const currentLang = useRef(lang);

    useEffect(() => {
        if (!hasInitialized.current) {
            setMessages([{ id: 'welcome-1', role: 'assistant', content: WELCOME_MESSAGES[lang] }]);
            hasInitialized.current = true;
            currentLang.current = lang;
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    // When language changes, reset the chat with updated messages
    useEffect(() => {
        if (hasInitialized.current && lang !== currentLang.current) {
            currentLang.current = lang;
            setMessages([{ id: 'welcome-1', role: 'assistant', content: WELCOME_MESSAGES[lang] }]);
        }
    }, [lang]);

    useEffect(() => {
        if (isOpen) {
            events.aiAssistantOpen();
        }
    }, [isOpen]);

    const sendMessage = useCallback(async (content: string) => {
        if (!content.trim()) return;

        const safeContent = content.trim().slice(0, 4_000);
        events.aiAssistantMessageSent(safeContent.length);

        const userMessage: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: safeContent,
        };

        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        // Brief pause so the reply doesn't feel instant/canned.
        await new Promise((resolve) => setTimeout(resolve, 350));

        setMessages(prev => [...prev, {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: STATIC_REPLY[currentLang.current],
        }]);
        setIsLoading(false);
    }, []);

    return {
        messages,
        isLoading,
        isOpen,
        sendMessage,
        setIsOpen,
    };
}
