"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, ArrowUpRight, Mic, MicOff } from "lucide-react";
import { useAIAssistant } from "@/hooks/useAIAssistant";
import { events } from "@/lib/gtag";
import { useLanguage } from "@/contexts/LanguageContext";
import { openContactModal } from "@/components/shared/ContactModal";
import Brand from "@/components/shared/Brand";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * next/image doesn't prefix a manual `/public`-rooted src with basePath
 * when `images.unoptimized` is set (required for static export) — see
 * apps/web/next.config.js. Same pattern as ComunidadClient.tsx.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const CLAUDE_ICON_SRC = `${BASE_PATH}/images/colaboradores/claude-icon.png`;

export function AIAssistant() {
  const { messages, isLoading, isOpen, sendMessage, setIsOpen } =
    useAIAssistant();
  const { lang } = useLanguage();
  const [inputValue, setInputValue] = useState("");
  const messagesViewportRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const [isListening, setIsListening] = useState(false);
  const [hasSpeechSupport, setHasSpeechSupport] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        setHasSpeechSupport(true);
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = lang === "en" ? "en-US" : "es-ES";

        rec.onstart = () => {
          setIsListening(true);
        };
        rec.onend = () => {
          setIsListening(false);
        };
        rec.onerror = () => {
          events.appError(
            "ai_assistant",
            "speech_recognition",
            "recognition_error",
            true,
            "cv"
          );
          setIsListening(false);
        };
        rec.onresult = (event: any) => {
          const text = event.results[0][0].transcript;
          if (text) {
            setInputValue((prev) => (prev ? prev + " " + text : text));
          }
        };

        recognitionRef.current = rec;
      }
    }
  }, [lang]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
      } catch {
        events.appError(
          "ai_assistant",
          "speech_recognition_start",
          "start_error",
          true,
          "cv"
        );
      }
    }
  };

  const scrollToBottom = () => {
    const viewport = messagesViewportRef.current;
    viewport?.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const openAssistant = useCallback(() => {
    if (isOpen) return;
    openerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    if (window.history.state?.mgaLayer !== "assistant") {
      window.history.pushState(
        { ...window.history.state, mgaLayer: "assistant" },
        "",
        window.location.href
      );
    }
    setIsOpen(true);
  }, [isOpen, setIsOpen]);

  const closeAssistant = useCallback(
    (method = "button") => {
      events.uiLayerClose("assistant", method, "assistant");
      setIsOpen(false);
      if (window.history.state?.mgaLayer === "assistant") {
        window.history.back();
      }
    },
    [setIsOpen]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onPopState = () => {
      if (window.history.state?.mgaLayer !== "assistant") {
        events.uiLayerClose("assistant", "browser_back", "assistant");
        setIsOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAssistant("escape");
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeAssistant, setIsOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current
      ?.querySelector<HTMLInputElement>("input:not(:disabled)")
      ?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      recognitionRef.current?.stop();
    };
  }, [isOpen]);

  const keepFocusInPanel = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const controls = Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), [tabindex="0"]'
      ) ?? []
    );
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  // Global event listener to open assistant from other components
  useEffect(() => {
    const handleOpen = () => {
      openAssistant();
    };
    window.addEventListener("open-ai-assistant", handleOpen);
    return () => window.removeEventListener("open-ai-assistant", handleOpen);
  }, [openAssistant]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      sendMessage(inputValue);
      setInputValue("");
    }
  };

  const handleOpenContact = () => {
    events.aiAssistantContactClick();
    openContactModal("ai_assistant");
  };

  const renderMessageContent = (content: string) => {
    const contactTagRegex = /\[ACTION:CONTACT\]/g;
    const hasContact = contactTagRegex.test(content);
    const cleanContent = content.replace(contactTagRegex, "").trim();

    return (
      <div className="mga-chat__content">
        <div className="mga-chat__prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {cleanContent}
          </ReactMarkdown>
        </div>
        {hasContact && (
          <button onClick={handleOpenContact} className="mga-chat__contact">
            <ArrowUpRight size={16} />
            <span>{lang === "en" ? "Get in touch" : "Escribime"}</span>
          </button>
        )}
      </div>
    );
  };

  return (
    <>
      <AnimatePresence
        onExitComplete={() => {
          if (
            openerRef.current?.isConnected &&
            openerRef.current.getClientRects().length
          )
            openerRef.current.focus();
          else if (window.matchMedia("(max-width: 820px)").matches)
            document
              .querySelector<HTMLButtonElement>(
                '.mga-mobile-bar button[aria-controls="mga-mobile-explore"]'
              )
              ?.focus();
          else triggerRef.current?.focus();
        }}
      >
        {isOpen && (
          <motion.div
            className="mga-chat-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => closeAssistant("outside")}
          >
            <motion.div
              id="mga-assistant-dialog"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="mga-chat-title"
              className="mga-chat"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.18 }}
              onClick={(event) => event.stopPropagation()}
              onKeyDown={keepFocusInPanel}
            >
              <header className="mga-chat__header">
                <div className="mga-chat__heading">
                  <Brand compact />
                  <span>{lang === "en" ? "Ask Claude" : "Preguntale a Claude"}</span>
                </div>
                <h2 id="mga-chat-title" className="sr-only">
                  {lang === "en" ? "Claude Academy assistant" : "Asistente de Claude Academy"}
                </h2>
                <button
                  className="mga-chat__icon-button"
                  type="button"
                  onClick={() => closeAssistant("button")}
                  aria-label={
                    lang === "en" ? "Close assistant" : "Cerrar asistente"
                  }
                >
                  <X size={19} />
                </button>
              </header>

              <div ref={messagesViewportRef} className="mga-chat__body">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`mga-chat__message${message.role === "user" ? " mga-chat__message--user" : ""}`}
                  >
                    <span className="mga-chat__message-label">
                      {message.role === "user"
                        ? lang === "en"
                          ? "You"
                          : "Vos"
                        : "Claude"}
                    </span>
                    <div className="mga-chat__message-body">
                      {message.role === "user" ? (
                        <p>{message.content}</p>
                      ) : (
                        renderMessageContent(message.content)
                      )}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="mga-chat__loading" role="status">
                    <span />
                    <span />
                    <span />
                    <span className="sr-only">
                      {lang === "en"
                        ? "Preparing a reply"
                        : "Preparando una respuesta"}
                    </span>
                  </div>
                )}
              </div>

              <div className="mga-chat__composer">
                <form onSubmit={handleSubmit}>
                  {isListening ? (
                    <div className="mga-chat__listening" role="status">
                      {lang === "en" ? "Listening…" : "Escuchando…"}
                      <span className="voice-wave">
                        <span className="voice-bar" />
                        <span className="voice-bar" />
                        <span className="voice-bar" />
                      </span>
                    </div>
                  ) : (
                    <input
                      type="text"
                      maxLength={4000}
                      value={inputValue}
                      onChange={(event) => setInputValue(event.target.value)}
                      aria-label={
                        lang === "en" ? "Your message" : "Tu mensaje"
                      }
                      placeholder={
                        lang === "en"
                          ? "Write your question…"
                          : "Escribí tu consulta…"
                      }
                      disabled={isLoading}
                    />
                  )}
                  {hasSpeechSupport && (
                    <button
                      type="button"
                      onClick={toggleListening}
                      className={`mga-chat__icon-button${isListening ? " is-listening" : ""}`}
                      aria-label={
                        lang === "en" ? "Voice input" : "Entrada de voz"
                      }
                      aria-pressed={isListening}
                    >
                      {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                    </button>
                  )}
                  <button
                    type="submit"
                    className="mga-chat__send"
                    disabled={!inputValue.trim() || isLoading}
                    aria-label={
                      lang === "en" ? "Send message" : "Enviar mensaje"
                    }
                  >
                    <Send size={18} />
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={triggerRef}
        onClick={isOpen ? () => closeAssistant("trigger") : openAssistant}
        className={`signal-assistant-trigger ${isOpen ? "is-open" : ""}`}
        aria-expanded={isOpen}
        aria-controls="mga-assistant-dialog"
        aria-label={
          isOpen
            ? lang === "en"
              ? "Close Claude assistant"
              : "Cerrar asistente de Claude"
            : lang === "en"
              ? "Ask Claude"
              : "Preguntale a Claude"
        }
      >
        <span
          className={`signal-assistant-trigger__icon${isOpen ? "" : " signal-assistant-trigger__icon--claude"}`}
        >
          {isOpen ? (
            <X size={17} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={CLAUDE_ICON_SRC} alt="" width={30} height={30} />
          )}
        </span>
        <span>{lang === "en" ? "Ask Claude" : "Preguntale a Claude"}</span>
      </button>
    </>
  );
}
