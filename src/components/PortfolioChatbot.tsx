import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  analyzeResumeQuestion,
  type AIBlueprintAnalysis,
  type AIDossierBrief,
  type ChatAction,
  type ChatActionKind,
} from '../lib/resumeAssistant';
import { ChatbotMosaicCanvas } from './ChatbotMosaicCanvas';

interface PortfolioChatbotProps {
  onOpenAbout: () => void;
  onOpenContact: (topic?: string) => void;
  onOpenEducation: () => void;
  onOpenResume: () => void;
  onOpenSkills: () => void;
  onOpenWorks: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  bullets?: string[];
  actions?: ChatAction[];
  suggestions?: string[];
  blueprint?: AIBlueprintAnalysis;
  dossier?: AIDossierBrief;
}

interface AiDossierCardProps {
  dossier: AIDossierBrief;
  onInquiry: (topic: string) => void;
}

function AiDossierCard({ dossier, onInquiry }: AiDossierCardProps) {
  const [tab, setTab] = useState<'pitch' | 'qa' | 'ml'>('pitch');
  const [openQaIndex, setOpenQaIndex] = useState<number>(0);

  const handleDownloadBrief = () => {
    const blob = new Blob([dossier.downloadText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Abid-Subair-AI-Brief.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="ai-dossier-card" aria-label={dossier.title}>
      <div className="ai-dossier-top">
        <span className="ai-holo-badge">
          <span className="ai-holo-dot" aria-hidden="true" />
          NEURAL DOSSIER // 3-LENS BRIEF
        </span>

        <div className="ai-dossier-tabs" role="tablist" aria-label="Dossier view lenses">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'pitch'}
            className={`ai-dossier-tab ${tab === 'pitch' ? 'is-active' : ''}`}
            onClick={() => setTab('pitch')}
          >
            30s Pitch
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'qa'}
            className={`ai-dossier-tab ${tab === 'qa' ? 'is-active' : ''}`}
            onClick={() => setTab('qa')}
          >
            Tech Q&amp;A
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'ml'}
            className={`ai-dossier-tab ${tab === 'ml' ? 'is-active' : ''}`}
            onClick={() => setTab('ml')}
          >
            മലയാളം
          </button>
        </div>
      </div>

      {tab === 'pitch' && (
        <div className="ai-dossier-pane">
          <ul className="ai-dossier-list">
            {dossier.pitchPoints.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
          <div className="ai-dossier-footer">
            <button type="button" className="ai-dossier-dl" onClick={handleDownloadBrief}>
              Download Brief (.txt) ↓
            </button>
            <button
              type="button"
              className="ai-holo-launch"
              onClick={() => onInquiry(dossier.inquiryTopic)}
            >
              <span>Connect with Abid</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}

      {tab === 'qa' && (
        <div className="ai-dossier-pane">
          <div className="ai-dossier-qa-list">
            {dossier.qaItems.map((item, idx) => {
              const isOpen = openQaIndex === idx;
              return (
                <div key={item.question} className={`ai-dossier-qa-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="ai-dossier-qa-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenQaIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="ai-dossier-qa-tag">{item.project}</span>
                  </button>
                  {isOpen && <p className="ai-dossier-qa-ans">{item.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'ml' && (
        <div className="ai-dossier-pane">
          <p className="ai-dossier-ml-lead">{dossier.malayalamIntro}</p>
          <ul className="ai-dossier-list">
            {dossier.malayalamHighlights.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ul>
          <button
            type="button"
            className="ai-holo-launch"
            onClick={() => onInquiry(dossier.inquiryTopic)}
          >
            <span>Send Inquiry in English / Malayalam</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionResultListItem
  extends ArrayLike<SpeechRecognitionResultItem> {
  readonly isFinal?: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultListItem>;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

const PROMPT_SUGGESTIONS = [
  'Analyze Profile & Resume',
  'Project Blueprint Simulator',
  'AI Executive Dossier',
  'Python & Django role fit',
  'Freelance & Hire',
  'Show all projects',
];

function getSpeechCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function PortfolioChatbot({
  onOpenAbout,
  onOpenContact,
  onOpenEducation,
  onOpenResume,
  onOpenSkills,
  onOpenWorks,
}: PortfolioChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [showQuickPrompts, setShowQuickPrompts] = useState(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [voiceNotice, setVoiceNotice] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [streamChars, setStreamChars] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const feedRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);
  const streamTimerRef = useRef<number | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const userQuestions = messages
    .filter((m) => m.role === 'user')
    .map((m) => m.text);

  const hasConversation = messages.length > 0;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isVoiceOpen) {
          recognitionRef.current?.stop();
          setIsListening(false);
          setIsVoiceOpen(false);
        } else if (isHistoryOpen) {
          setIsHistoryOpen(false);
        } else {
          setIsOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isHistoryOpen, isVoiceOpen]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (streamTimerRef.current !== null) {
        window.clearInterval(streamTimerRef.current);
      }
      recognitionRef.current?.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen || !hasConversation) return;
    const frame = window.requestAnimationFrame(() => {
      if (feedRef.current) {
        feedRef.current.scrollTop = feedRef.current.scrollHeight;
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [messages, isThinking, streamingId, streamChars, isOpen, hasConversation]);

  useEffect(() => {
    if (isOpen) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
    recognitionRef.current?.stop();
  }, [isOpen]);

  const handleAction = (kind: ChatActionKind) => {
    setIsOpen(false);
    setIsHistoryOpen(false);
    if (kind === 'resume') {
      onOpenResume();
      return;
    }
    if (kind === 'contact') {
      onOpenContact();
      return;
    }
    if (kind === 'about') {
      onOpenAbout();
      return;
    }
    if (kind === 'works') {
      onOpenWorks();
      return;
    }
    if (kind === 'skills') {
      onOpenSkills();
      return;
    }
    if (kind === 'education') {
      onOpenEducation();
    }
  };

  const askQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isThinking) return;

    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setStreamingId(null);
    setStreamChars(0);
    setIsHistoryOpen(false);
    setShowQuickPrompts(false);
    setVoiceNotice('');

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${prev.length + 1}`,
        role: 'user',
        text: trimmed,
      },
    ]);
    setInput('');

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      const reply = analyzeResumeQuestion(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${prev.length + 1}`,
          role: 'assistant',
          ...reply,
        },
      ]);
      return;
    }

    setIsThinking(true);
    timerRef.current = window.setTimeout(() => {
      const reply = analyzeResumeQuestion(trimmed);
      setIsThinking(false);
      let nextBotId = '';
      setMessages((prev) => {
        nextBotId = `bot-${prev.length + 1}`;
        return [
          ...prev,
          {
            id: nextBotId,
            role: 'assistant',
            ...reply,
          },
        ];
      });

      const targetLen = reply.text.length;
      if (targetLen > 0) {
        setStreamingId(nextBotId);
        setStreamChars(0);
        let cursor = 0;
        streamTimerRef.current = window.setInterval(() => {
          cursor = Math.min(targetLen, cursor + 4);
          setStreamChars(cursor);
          if (cursor >= targetLen) {
            if (streamTimerRef.current !== null) {
              window.clearInterval(streamTimerRef.current);
              streamTimerRef.current = null;
            }
            setStreamingId(null);
          }
        }, 16);
      }

      timerRef.current = null;
    }, 820);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    askQuestion(input);
  };

  const handleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setStreamingId(null);
    setStreamChars(0);
    setSpeakingId(null);
    setIsThinking(false);
    setIsHistoryOpen(false);
    setMessages([]);
  };

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  };

  const handleSpeakReply = (msg: ChatMessage) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingId === msg.id) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const parts = [
      msg.text,
      ...(msg.bullets ?? []),
      msg.blueprint
        ? `${msg.blueprint.title}. ${msg.blueprint.matchSummary}.`
        : '',
    ]
      .filter(Boolean)
      .join('. ');
    const utterance = new SpeechSynthesisUtterance(parts);
    utterance.lang = 'en-US';
    utterance.rate = 1.02;
    utterance.onend = () => setSpeakingId((cur) => (cur === msg.id ? null : cur));
    utterance.onerror = () => setSpeakingId((cur) => (cur === msg.id ? null : cur));
    setSpeakingId(msg.id);
    window.speechSynthesis.speak(utterance);
  };

  const closeVoiceStage = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
    setIsVoiceOpen(false);
    setLiveTranscript('');
    window.setTimeout(() => inputRef.current?.focus(), 40);
  };

  const handleVoiceToggle = () => {
    if (isVoiceOpen || isListening) {
      closeVoiceStage();
      return;
    }

    stopSpeech();
    setIsHistoryOpen(false);
    setShowQuickPrompts(false);
    setLiveTranscript('');
    setVoiceNotice('');
    setIsVoiceOpen(true);

    const SpeechCtor = getSpeechCtor();
    if (!SpeechCtor) {
      setIsListening(false);
      setVoiceNotice('Voice recognition is unavailable here — tap to type.');
      return;
    }

    const recognition = new SpeechCtor();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      let combined = '';
      let finalChunk = false;
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        if (res?.[0]?.transcript) {
          combined += res[0].transcript;
        }
        if (res?.isFinal) {
          finalChunk = true;
        }
      }
      const cleaned = combined.trim();
      if (!cleaned) return;
      setLiveTranscript(cleaned);
      setInput(cleaned);
      if (finalChunk) {
        recognition.stop();
        setIsListening(false);
        setIsVoiceOpen(false);
        setLiveTranscript('');
        askQuestion(cleaned);
      }
    };
    recognition.onerror = () => {
      setIsListening(false);
      setVoiceNotice('Microphone access unavailable — tap orb or X to type.');
    };
    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    try {
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceNotice('Microphone unavailable — tap to type instead.');
    }
  };

  const handleCopyReply = async (msg: ChatMessage) => {
    const content = [msg.text, ...(msg.bullets ?? []).map((b) => `- ${b}`)].join('\n');
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === msg.id ? null : cur)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="chatbot-studio-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Abid Subair AI Portfolio & Resume Studio"
        >
          <ChatbotMosaicCanvas dimmed={hasConversation || isVoiceOpen} />

          {isVoiceOpen && (
            <div
              className="chatbot-voice-stage"
              role="dialog"
              aria-label="Voice assistant listening"
            >
              <button
                type="button"
                className="chatbot-studio-close chatbot-voice-close"
                onClick={closeVoiceStage}
                aria-label="Close voice assistant"
              >
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M3.25 3.25L10.75 10.75M10.75 3.25L3.25 10.75"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <div className="chatbot-voice-content">
                <h2 className="chatbot-voice-title">
                  <span className="is-muted">Listening to</span>
                  <span className="is-bright">your voice...</span>
                </h2>

                <button
                  type="button"
                  className={`chatbot-voice-orb-btn ${isListening ? 'is-active' : ''}`}
                  onClick={closeVoiceStage}
                  aria-label="Stop voice listening"
                >
                  <span className="chatbot-voice-orb-halo" aria-hidden="true" />
                  <span className="chatbot-voice-orb" aria-hidden="true">
                    <span className="chatbot-voice-orb-mesh" />
                    <span className="chatbot-voice-orb-rim" />
                    <svg
                      className="chatbot-voice-cluster"
                      width="46"
                      height="46"
                      viewBox="0 0 48 48"
                      fill="none"
                    >
                      <circle cx="24" cy="24" r="3.8" stroke="currentColor" strokeWidth="1.9" />
                      <circle cx="34.6" cy="24" r="3.8" stroke="currentColor" strokeWidth="1.9" />
                      <circle cx="29.3" cy="33.18" r="3.8" stroke="currentColor" strokeWidth="1.9" />
                      <circle cx="18.7" cy="33.18" r="3.8" stroke="currentColor" strokeWidth="1.9" />
                      <circle cx="13.4" cy="24" r="3.8" stroke="currentColor" strokeWidth="1.9" />
                      <circle cx="18.7" cy="14.82" r="3.8" stroke="currentColor" strokeWidth="1.9" />
                      <circle cx="29.3" cy="14.82" r="3.8" stroke="currentColor" strokeWidth="1.9" />
                    </svg>
                  </span>
                </button>

                <button
                  type="button"
                  className="chatbot-voice-pill"
                  onClick={closeVoiceStage}
                >
                  <svg
                    className={`chatbot-voice-spinner ${isListening ? 'is-spinning' : ''}`}
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 1.5v2.3M8 12.2v2.3M1.5 8h2.3M12.2 8h2.3M3.4 3.4l1.65 1.65M10.95 10.95l1.65 1.65M12.6 3.4l-1.65 1.65M5.05 10.95L3.4 12.6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>{isListening ? 'Listening Voice' : 'Back to Chat'}</span>
                </button>
              </div>

              <p className="chatbot-voice-caption">
                {liveTranscript ? (
                  <span className="is-transcript">&ldquo;{liveTranscript}&rdquo;</span>
                ) : voiceNotice ? (
                  voiceNotice
                ) : (
                  'Turning spoken questions into portfolio insights & answers.'
                )}
              </p>
            </div>
          )}

          <div className="chatbot-studio-top">
            <div className="chatbot-history-wrap">
              <button
                type="button"
                className="chatbot-history-pill"
                aria-expanded={isHistoryOpen}
                onClick={() => setIsHistoryOpen((prev) => !prev)}
              >
                <svg
                  className="chatbot-history-icon"
                  width="13"
                  height="13"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 8a5.5 5.5 0 1 0 1.3-3.55M2.5 2.75v2.4h2.4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 5.25V8l1.85 1.1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>History</span>
                <svg
                  className={`chatbot-history-caret ${isHistoryOpen ? 'is-open' : ''}`}
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 4.5L6 7.5L9 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {isHistoryOpen && (
                <div className="chatbot-history-menu" role="menu">
                  <div className="chatbot-history-head">
                    <span>
                      {userQuestions.length > 0 ? 'RECENT QUESTIONS' : 'QUICK PROMPTS'}
                    </span>
                    {hasConversation && (
                      <button
                        type="button"
                        className="chatbot-history-clear"
                        onClick={handleReset}
                      >
                        New chat
                      </button>
                    )}
                  </div>
                  {(userQuestions.length > 0 ? userQuestions : PROMPT_SUGGESTIONS).map(
                    (item, i) => (
                      <button
                        key={`${item}-${i}`}
                        type="button"
                        className="chatbot-history-item"
                        onClick={() => askQuestion(item)}
                      >
                        {item}
                      </button>
                    ),
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              className="chatbot-studio-close"
              onClick={() => {
                stopSpeech();
                recognitionRef.current?.stop();
                setIsListening(false);
                setIsVoiceOpen(false);
                setIsOpen(false);
              }}
              aria-label="Close AI assistant"
            >
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M3.25 3.25L10.75 10.75M10.75 3.25L3.25 10.75"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div
            className={`chatbot-studio-body ${hasConversation ? 'has-messages' : 'is-empty'}`}
          >
            {!hasConversation ? (
              <div className="chatbot-hero-stage">
                <h2 className="chatbot-hero-prompt">what&apos;s on your mind?</h2>
              </div>
            ) : (
              <div ref={feedRef} className="chatbot-studio-feed" aria-live="polite">
                {messages.map((msg) => {
                  const isCurrentlyStreaming = msg.id === streamingId;
                  const visibleText = isCurrentlyStreaming
                    ? msg.text.slice(0, streamChars)
                    : msg.text;
                  return (
                  <div
                    key={msg.id}
                    className={`chatbot-msg ${msg.role === 'user' ? 'is-user' : 'is-bot'}`}
                  >
                    <p className="chatbot-msg-text">
                      {visibleText}
                      {isCurrentlyStreaming && (
                        <span className="ai-stream-cursor" aria-hidden="true" />
                      )}
                    </p>

                    {!isCurrentlyStreaming && msg.bullets && msg.bullets.length > 0 && (
                      <ul className="chatbot-msg-list">
                        {msg.bullets.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    )}

                    {!isCurrentlyStreaming && msg.dossier && (
                      <AiDossierCard
                        dossier={msg.dossier}
                        onInquiry={(topic) => {
                          stopSpeech();
                          setIsOpen(false);
                          setIsHistoryOpen(false);
                          onOpenContact(topic);
                        }}
                      />
                    )}

                    {!isCurrentlyStreaming && msg.blueprint && (() => {
                      const bp = msg.blueprint;
                      const radius = 27;
                      const circumference = 2 * Math.PI * radius;
                      const dashOffset = circumference * (1 - bp.matchPercent / 100);
                      const gradId = `holo-grad-${msg.id}`;
                      return (
                        <div className="ai-holo-card" aria-label={bp.title}>
                          <span className="ai-holo-scanline" aria-hidden="true" />
                          <div className="ai-holo-head">
                            <span className="ai-holo-badge">
                              <span className="ai-holo-dot" aria-hidden="true" />
                              {bp.kind === 'project-scope'
                                ? 'NEURAL BLUEPRINT // PROJECT'
                                : 'NEURAL FIT ENGINE // PROFILE'}
                            </span>
                            <span className="ai-holo-ratio">
                              {bp.matchedCount}/{bp.totalChecks} VERIFIED
                            </span>
                          </div>

                          <div className="ai-holo-overview">
                            <div className="ai-holo-ring-wrap">
                              <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
                                <defs>
                                  <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#6b85ff" />
                                    <stop offset="100%" stopColor="#5ce1e6" />
                                  </linearGradient>
                                </defs>
                                <circle
                                  cx="36"
                                  cy="36"
                                  r={radius}
                                  fill="none"
                                  stroke="rgba(255, 255, 255, 0.1)"
                                  strokeWidth="5"
                                />
                                <circle
                                  className="ai-holo-ring-fill"
                                  cx="36"
                                  cy="36"
                                  r={radius}
                                  fill="none"
                                  stroke={`url(#${gradId})`}
                                  strokeWidth="5"
                                  strokeLinecap="round"
                                  strokeDasharray={circumference.toFixed(2)}
                                  strokeDashoffset={dashOffset.toFixed(2)}
                                  transform="rotate(-90 36 36)"
                                />
                              </svg>
                              <div className="ai-holo-ring-val">{bp.matchPercent}%</div>
                            </div>

                            <div className="ai-holo-meta">
                              <div className="ai-holo-title">{bp.title}</div>
                              <p className="ai-holo-summary">{bp.matchSummary}</p>
                            </div>
                          </div>

                          <div className="ai-holo-proof-grid">
                            {bp.proofItems.map((item) => (
                              <div
                                key={item.skill}
                                className={`ai-holo-proof ${item.status === 'gap' ? 'is-gap' : 'is-verified'}`}
                              >
                                <span className="ai-holo-proof-skill">
                                  {item.status === 'verified' ? '✓' : '○'} {item.skill}
                                </span>
                                <span className="ai-holo-proof-src">{item.proof}</span>
                              </div>
                            ))}
                          </div>

                          <div className="ai-holo-phases">
                            {bp.phases.map((phase) => (
                              <div key={phase.step} className="ai-holo-phase">
                                <span className="ai-holo-step">{phase.step}</span>
                                <div>
                                  <div className="ai-holo-phase-title">{phase.title}</div>
                                  <div className="ai-holo-phase-detail">{phase.detail}</div>
                                </div>
                              </div>
                            ))}
                          </div>

                          <button
                            type="button"
                            className="ai-holo-launch"
                            onClick={() => {
                              stopSpeech();
                              setIsOpen(false);
                              setIsHistoryOpen(false);
                              onOpenContact(bp.inquiryDraft);
                            }}
                          >
                            <span>Send Blueprint to Abid Inquiry</span>
                            <span aria-hidden="true">→</span>
                          </button>
                        </div>
                      );
                    })()}

                    {!isCurrentlyStreaming && msg.role === 'assistant' && (
                      <div className="chatbot-msg-actions">
                        {(msg.actions ?? []).map((action) => (
                          <button
                            key={action.label}
                            type="button"
                            className="chatbot-action-pill"
                            onClick={() => handleAction(action.kind)}
                          >
                            {action.label}
                          </button>
                        ))}
                        <button
                          type="button"
                          className={`chatbot-copy-btn ${speakingId === msg.id ? 'is-speaking' : ''}`}
                          onClick={() => handleSpeakReply(msg)}
                          aria-label={speakingId === msg.id ? 'Stop voice readout' : 'Read answer aloud'}
                        >
                          {speakingId === msg.id ? (
                            <span className="ai-speak-eq" aria-hidden="true">
                              <span />
                              <span />
                              <span />
                            </span>
                          ) : (
                            <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                              <path
                                d="M2.5 6.25h2.75L9 3v10L5.25 9.75H2.5V6.25Z"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M11.5 5.25a4 4 0 0 1 0 5.5"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                              />
                            </svg>
                          )}
                          <span>{speakingId === msg.id ? 'Stop' : 'Listen'}</span>
                        </button>
                        <button
                          type="button"
                          className={`chatbot-copy-btn ${copiedId === msg.id ? 'is-copied' : ''}`}
                          onClick={() => handleCopyReply(msg)}
                        >
                          {copiedId === msg.id ? (
                            <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                              <path
                                d="M2.75 7.25L5.5 10L11.25 4"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ) : (
                            <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                              <rect
                                x="4.5"
                                y="4.5"
                                width="7.25"
                                height="7.25"
                                rx="1.6"
                                stroke="currentColor"
                                strokeWidth="1.35"
                              />
                              <path
                                d="M9.5 4.5V3.4A1.4 1.4 0 0 0 8.1 2H3.4A1.4 1.4 0 0 0 2 3.4v4.7a1.4 1.4 0 0 0 1.4 1.4h1.1"
                                stroke="currentColor"
                                strokeWidth="1.35"
                                strokeLinecap="round"
                              />
                            </svg>
                          )}
                          <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    )}

                    {!isCurrentlyStreaming && msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="chatbot-suggestions">
                        {msg.suggestions.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            className="chatbot-chip"
                            onClick={() => askQuestion(chip)}
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  );
                })}

                {isThinking && (
                  <div className="chatbot-thinking" role="status" aria-label="Thinking">
                    <span className="chatbot-think-orbs" aria-hidden="true">
                      <span className="chatbot-think-orb is-back" />
                      <span className="chatbot-think-orb is-front" />
                    </span>
                    <span className="chatbot-think-text">Thinking...</span>
                  </div>
                )}
              </div>
            )}

            <div className="chatbot-glass-dock">
              {showQuickPrompts && (
                <div className="chatbot-quick-bar">
                  {PROMPT_SUGGESTIONS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="chatbot-chip"
                      onClick={() => askQuestion(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              <form className="chatbot-glass-card" onSubmit={handleSubmit}>
                <input
                  ref={inputRef}
                  type="text"
                  className="chatbot-glass-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={voiceNotice || 'Ask Abid AI or paste a job / project idea...'}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  data-gramm="false"
                  aria-label="Ask AI about Abid Subair's portfolio and resume"
                />

                <div className="chatbot-glass-bar">
                  <div className="chatbot-glass-tools">
                    <button
                      type="button"
                      className={`chatbot-tool-btn ${showQuickPrompts ? 'is-active' : ''}`}
                      onClick={() => setShowQuickPrompts((prev) => !prev)}
                      title="Quick prompts"
                      aria-label="Toggle suggested questions"
                    >
                      <svg width="19" height="19" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M8 3.25V12.75M3.25 8H12.75"
                          stroke="currentColor"
                          strokeWidth="1.85"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </div>

                  <div className="chatbot-glass-actions">
                    <button
                      type="button"
                      className={`chatbot-mic-btn ${isListening ? 'is-listening' : ''}`}
                      onClick={handleVoiceToggle}
                      title="Voice input"
                      aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
                    >
                      <svg width="21" height="21" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <rect
                          x="6"
                          y="2"
                          width="4"
                          height="6.8"
                          rx="2"
                          stroke="currentColor"
                          strokeWidth="1.85"
                        />
                        <path
                          d="M3.25 7.25a4.75 4.75 0 0 0 9.5 0M8 12v2.1"
                          stroke="currentColor"
                          strokeWidth="1.85"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>

                    <button
                      type="submit"
                      className="chatbot-glass-send"
                      disabled={!input.trim() || isThinking}
                      aria-label="Send question"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M8 12.25V3.75M4.25 7.5L8 3.75L11.75 7.5"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {!isOpen && (
        <div className="chatbot-dock">
          <button
            type="button"
            className="chatbot-fab"
            onClick={() => {
              setIsVoiceOpen(false);
              setIsOpen(true);
            }}
            aria-expanded={false}
            aria-label="Open Resume and Portfolio AI chat"
          >
            <span className="chatbot-fab-prism" aria-hidden="true" />
            <span className="chatbot-fab-waves" aria-hidden="true">
              <svg
                className="chatbot-fab-wave-track is-back"
                viewBox="0 0 240 60"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="chatbot-pill-aura" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3568ff" stopOpacity="0.88" />
                    <stop offset="26%" stopColor="#82b8ff" stopOpacity="0.96" />
                    <stop offset="50%" stopColor="#fff3d1" stopOpacity="1" />
                    <stop offset="74%" stopColor="#ffb38a" stopOpacity="0.94" />
                    <stop offset="100%" stopColor="#3568ff" stopOpacity="0.88" />
                  </linearGradient>
                  <linearGradient id="chatbot-pill-core" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4f7cff" stopOpacity="0.82" />
                    <stop offset="25%" stopColor="#ffffff" stopOpacity="0.98" />
                    <stop offset="50%" stopColor="#ffe1a8" stopOpacity="1" />
                    <stop offset="75%" stopColor="#ffffff" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#4f7cff" stopOpacity="0.82" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 33 C20 24, 40 24, 60 33 C80 42, 100 42, 120 33 C140 24, 160 24, 180 33 C200 42, 220 42, 240 33"
                  fill="none"
                  stroke="url(#chatbot-pill-aura)"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  opacity="0.65"
                />
                <path
                  d="M0 34 C20 41, 40 41, 60 34 C80 27, 100 27, 120 34 C140 41, 160 41, 180 34 C200 27, 220 27, 240 34"
                  fill="none"
                  stroke="url(#chatbot-pill-core)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                className="chatbot-fab-wave-track is-front"
                viewBox="0 0 240 60"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 33 C20 26, 40 26, 60 33 C80 40, 100 40, 120 33 C140 26, 160 26, 180 33 C200 40, 220 40, 240 33"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.52"
                />
              </svg>
            </span>
            <span className="chatbot-fab-rim" aria-hidden="true" />
            <span className="chatbot-fab-label">ASK AI</span>
          </button>
        </div>
      )}
    </>
  );
}
