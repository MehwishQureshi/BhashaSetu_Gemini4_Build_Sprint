/**
 * File: src/screens/AskBhashaSetuScreen.tsx
 * Responsibility: Multilingual conversational assistant powered by server-side Gemini
 * grounded in verified scheme records, with Firestore conversation history persistence,
 * code-mixed query support (English/Hindi/Kannada), scheme citation cards, and follow-ups.
 * Feature: Ask BhashaSetu AI Assistant.
 * Dependencies: lucide-react, src/context/AppContext.tsx, src/services/apiClient.ts, src/services/firestoreRepository.ts.
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  Loader2,
  MessageSquarePlus,
  MessageSquareText,
  Mic,
  MicOff,
  Send,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { VERIFIED_SCHEMES } from '../data/verifiedSchemes.ts';
import { useSpeechTools } from '../hooks/useSpeechTools.ts';
import { pickLocalized } from '../i18n/localize.ts';
import { apiClient } from '../services/apiClient.ts';
import {
  appendChatMessageRecord,
  createConversationRecord,
  subscribeConversationMessages,
} from '../services/firestoreRepository.ts';
import type { ChatMessageRecord, Language } from '../types/index.ts';

const STARTER_PROMPTS: Record<Language, string[]> = {
  en: [
    'Which verified schemes support small farmers in Karnataka?',
    'What documents do I need for Ayushman Bharat PM-JAY health cover?',
    'How does PM Surya Ghar rooftop solar subsidy work?',
    'I am an unemployed graduate in Karnataka — am I eligible for Yuva Nidhi?',
  ],
  hi: [
    'छोटे किसानों के लिए पीएम-किसान और फसल बीमा की पात्रता क्या है?',
    'आयुष्मान भारत कार्ड बनवाने के लिए कौन से दस्तावेज़ चाहिए?',
    'PM Surya Ghar solar subsidy kaise apply karein?',
    'स्ट्रीट वेंडर के लिए पीएम स्वनिधि लोन की जानकारी दें।',
  ],
  kn: [
    'ಕರ್ನಾಟಕದ ಸಣ್ಣ ರೈತರಿಗೆ ಲಭ್ಯವಿರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಯಾವುವು?',
    'ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಬೇಕಾಗುವ ದಾಖಲೆಗಳು ಯಾವುವು?',
    'Karnataka Yuva Nidhi yojana yaarige sigutte?',
    'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಪಡೆಯುವುದು ಹೇಗೆ?',
  ],
  ta: [
    'தமிழ்நாட்டில் கலைஞர் மகளிர் உரிமைத் தொகை திட்டத்திற்கான தகுதி என்ன?',
    'ஆயுஷ்மான் பாரத் மருத்துவக் காப்பீட்டுக்கு என்ன ஆவணங்கள் தேவை?',
    'PM-KISAN விவசாய உதவித்தொகைக்கு எப்படி விண்ணப்பிப்பது?',
    'PM Surya Ghar சூரிய மின்சக்தி மானியம் எவ்வாறு கிடைக்கும்?',
  ],
  te: [
    'తెలంగాణలో రైతు భరోసా / రైతు బంధు పథకానికి అర్హత ఏమిటి?',
    'ఆయుష్మాన్ భారత్ ఆరోగ్య కార్డు పొందడానికి ఏ పత్రాలు అవసరం?',
    'PM-KISAN మరియు పంట బీమా (PMFBY) ప్రయోజనాలు ఏమిటి?',
    'PM సూర్య ఘర్ సోలార్ సబ్సిడీకి ఎలా దరఖాస్తు చేయాలి?',
  ],
  mr: [
    'महाराष्ट्रात मुख्यमंत्री माझी लाडकी बहीण योजनेची पात्रता व कागदपत्रे काय आहेत?',
    'महात्मा ज्योतिराव फुले जन आरोग्य योजनेतून (MJPJAY) किती उपचार कवच मिळते?',
    'शेतकऱ्यांसाठी पीएम-किसान आणि पीक विमा योजनेची माहिती द्या.',
    'पीएम सूर्य घर सोलर सबसिडीसाठी अर्ज कसा करावा?',
  ],
  bn: [
    'পশ্চিমবঙ্গে লক্ষ্মীর ভাণ্ডার প্রকল্পের যোগ্যতা ও প্রয়োজনীয় নথি কী কী?',
    'আয়ুষ্মান ভারত স্বাস্থ্য বিমা কার্ডের জন্য কোন কোন নথি লাগে?',
    'ক্ষুদ্র কৃষকদের জন্য পিএম-কিসান ও ফসল বিমা প্রকল্প কীভাবে কাজ করে?',
    'পিএম সূর্য ঘর সোলার সাবসিডি পাওয়ার নিয়ম কী?',
  ],
};

export const AskBhashaSetuScreen: React.FC = () => {
  const {
    language,
    t,
    firebaseUser,
    userProfile,
    conversations,
    pendingChatPrompt,
    consumePendingChatPrompt,
    navigateTo,
  } = useApp();

  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessageRecord[]>([]);
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    canRecognize,
    canSpeak,
    isListening,
    speechError,
    speakingId,
    startListening,
    stopListening,
    toggleSpeak,
    stopSpeaking,
  } = useSpeechTools(language);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Subscribe to Firestore messages when a Firestore conversation is selected
  useEffect(() => {
    if (!firebaseUser || !activeConversationId || activeConversationId.startsWith('local_')) {
      return;
    }
    const unsub = subscribeConversationMessages(firebaseUser.uid, activeConversationId, setMessages);
    return () => unsub();
  }, [firebaseUser, activeConversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || sending) return;

    setErrorMsg(null);
    setSending(true);
    setInputText('');

    const historyTurns = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    let convId = activeConversationId;
    const isSyncedUser = Boolean(firebaseUser);

    try {
      // Ensure conversation exists in Firestore for signed-in / anonymous Firebase users
      if (isSyncedUser && firebaseUser) {
        if (!convId || convId.startsWith('local_')) {
          convId = await createConversationRecord(firebaseUser.uid, trimmed.slice(0, 120), language);
          setActiveConversationId(convId);
        }
        await appendChatMessageRecord({
          uid: firebaseUser.uid,
          conversationId: convId,
          role: 'user',
          content: trimmed,
          language,
          newMessageCount: messages.length + 1,
        });
      } else {
        const localConvId = convId || `local_conv_${Date.now()}`;
        if (!convId) setActiveConversationId(localConvId);
        const userMsg: ChatMessageRecord = {
          id: `local_u_${Date.now()}`,
          userId: 'local_guest',
          conversationId: localConvId,
          role: 'user',
          content: trimmed,
          language,
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, userMsg]);
        convId = localConvId;
      }

      const response = await apiClient.sendChat({
        message: trimmed,
        language,
        history: historyTurns,
        userContext: {
          state: userProfile?.state || 'KA',
        },
      });

      if (isSyncedUser && firebaseUser && convId && !convId.startsWith('local_')) {
        await appendChatMessageRecord({
          uid: firebaseUser.uid,
          conversationId: convId,
          role: 'assistant',
          content: response.answer,
          language: response.languageDetected || language,
          matchedSchemeIds: response.matchedSchemeIds,
          followUpQuestions: response.followUpQuestions,
          newMessageCount: messages.length + 2,
        });
      } else if (convId) {
        const aiMsg: ChatMessageRecord = {
          id: `local_a_${Date.now()}`,
          userId: 'local_guest',
          conversationId: convId,
          role: 'assistant',
          content: response.answer,
          language: response.languageDetected || language,
          matchedSchemeIds: response.matchedSchemeIds,
          followUpQuestions: response.followUpQuestions,
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, aiMsg]);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to get a response from BhashaSetu.');
    } finally {
      setSending(false);
    }
  };

  // Auto-send prompt when navigated from a Scheme Detail page
  useEffect(() => {
    if (pendingChatPrompt) {
      const prompt = consumePendingChatPrompt();
      if (prompt) {
        setActiveConversationId(null);
        setMessages([]);
        void sendMessage(prompt);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingChatPrompt]);

  const handleNewConversation = () => {
    stopSpeaking();
    stopListening();
    setActiveConversationId(null);
    setMessages([]);
    setErrorMsg(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 items-start">
      {/* Left History Sidebar */}
      <aside className="lg:col-span-3 bg-surface-container-lowest rounded-3xl p-4 shadow-sm border border-outline-variant/25 flex flex-col gap-3">
        <button
          type="button"
          onClick={handleNewConversation}
          className="w-full py-2.5 px-4 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>{t.chat.newChat}</span>
        </button>

        <div className="pt-2 border-t border-outline-variant/20">
          <h2 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider px-2 mb-2">
            {t.chat.historyTitle}
          </h2>
          {conversations.length === 0 ? (
            <p className="text-xs text-on-surface-variant px-2 py-3">{t.chat.noHistory}</p>
          ) : (
            <div className="flex flex-col gap-1 max-h-96 overflow-y-auto">
              {conversations.map((conv) => {
                const active = activeConversationId === conv.id;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-colors flex flex-col gap-0.5 cursor-pointer ${
                      active
                        ? 'bg-primary-fixed/40 text-on-primary-fixed font-semibold'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    <span className="truncate">{conv.title}</span>
                    <span className="text-[11px] text-on-surface-variant tabular-nums">
                      {conv.messageCount} msgs • {conv.language.toUpperCase()}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </aside>

      {/* Main Conversational Surface */}
      <section className="lg:col-span-9 bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/25 flex flex-col min-h-[600px] overflow-hidden">
        {/* Top Chat Header */}
        <div className="p-5 sm:p-6 border-b border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-surface-container-low/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
              <MessageSquareText className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-bold text-on-surface">
                {t.chat.pageTitle}
              </h1>
              <p className="text-xs sm:text-sm text-on-surface-variant">{t.chat.pageSubtitle}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary shrink-0">
            <ShieldCheck className="w-4 h-4" />
            <span>Grounded in Verified Portals</span>
          </span>
        </div>

        {/* Messages Feed */}
        <div className="flex-1 p-5 sm:p-6 flex flex-col gap-5 overflow-y-auto max-h-[540px]">
          {messages.length === 0 ? (
            <div className="my-auto flex flex-col items-center text-center gap-5 py-6">
              <div className="w-14 h-14 rounded-2xl bg-primary-fixed/50 text-primary flex items-center justify-center">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="max-w-lg flex flex-col gap-1">
                <h2 className="font-display text-lg font-semibold text-on-surface">
                  {t.chat.starterPromptsTitle}
                </h2>
                <p className="text-sm text-on-surface-variant">{t.chat.disclaimer}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-2xl">
                {(STARTER_PROMPTS[language] || STARTER_PROMPTS.en).map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="text-left p-3.5 rounded-2xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/30 text-sm text-on-surface transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              const citedSchemes = (msg.matchedSchemeIds || [])
                .map((id) => VERIFIED_SCHEMES.find((s) => s.id === id))
                .filter((s): s is NonNullable<typeof s> => Boolean(s));

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-2.5 ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3.5 text-sm sm:text-base whitespace-pre-wrap leading-relaxed ${
                      isUser
                        ? 'bhashasetu-user-surface rounded-br-md'
                        : 'bhashasetu-ai-surface rounded-bl-md'
                    }`}
                  >
                    <div>{msg.content}</div>
                    {!isUser && canSpeak && (
                      <div className="mt-2 pt-2 border-t border-outline-variant/25 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() => toggleSpeak(msg.id, msg.content, msg.language || language)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer"
                        >
                          {speakingId === msg.id ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5" />
                              <span>{t.enhancements.stopListening}</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>{t.enhancements.listen}</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Verified Scheme Citations */}
                  {!isUser && citedSchemes.length > 0 && (
                    <div className="max-w-[90%] sm:max-w-[82%] flex flex-col gap-2">
                      <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                        {t.chat.verifiedSources}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {citedSchemes.map((scheme) => (
                          <div
                            key={scheme.id}
                            className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col gap-1.5"
                          >
                            <span className="text-xs font-semibold text-on-surface">
                              {pickLocalized(scheme.name, language)}
                            </span>
                            <span className="text-[11px] text-on-surface-variant line-clamp-2">
                              {pickLocalized(scheme.shortBenefit, language)}
                            </span>
                            <div className="flex items-center justify-between pt-1">
                              <button
                                type="button"
                                onClick={() =>
                                  navigateTo('explore-schemes', { schemeId: scheme.id })
                                }
                                className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                              >
                                {t.schemes.viewDetails}
                              </button>
                              <a
                                href={scheme.officialApplicationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-on-surface-variant hover:text-primary"
                              >
                                <span>Official Portal</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Clickable Follow-Up Questions */}
                  {!isUser && msg.followUpQuestions && msg.followUpQuestions.length > 0 && (
                    <div className="max-w-[90%] sm:max-w-[82%] flex flex-wrap gap-1.5 pt-0.5">
                      {msg.followUpQuestions.map((fq, idx) => (
                        <button
                          key={idx}
                          type="button"
                          disabled={sending}
                          onClick={() => void sendMessage(fq)}
                          className="px-3 py-1.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-xs font-medium text-primary border border-primary/20 transition-colors cursor-pointer"
                        >
                          {fq}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}

          {sending && (
            <div className="flex items-center gap-2.5 text-sm text-primary bg-surface-container-low px-4 py-3 rounded-2xl self-start">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{t.chat.thinking}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-error-container/70 text-on-error-container text-xs sm:text-sm flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-error" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            stopListening();
            void sendMessage(inputText);
          }}
          className="p-4 border-t border-outline-variant/25 bg-surface-container-lowest flex flex-col gap-2"
        >
          {isListening && (
            <div className="text-xs font-semibold text-primary flex items-center gap-2 px-1">
              <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
              <span>{t.enhancements.voiceListening}</span>
            </div>
          )}
          {speechError && (
            <div className="text-xs text-error px-1">{speechError}</div>
          )}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              maxLength={2000}
              disabled={sending}
              placeholder={t.chat.inputPlaceholder}
              className="flex-1 h-12 px-4 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm sm:text-base text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary"
            />
            {canRecognize && (
              <button
                type="button"
                disabled={sending}
                onClick={() => startListening((transcript) => setInputText(transcript))}
                title={isListening ? t.enhancements.stopListening : t.enhancements.voiceStart}
                aria-label={isListening ? t.enhancements.stopListening : t.enhancements.voiceStart}
                aria-pressed={isListening}
                className={`h-12 px-3.5 rounded-xl font-semibold text-sm inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  isListening
                    ? 'bg-error text-on-error'
                    : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/40'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}
            <button
              type="submit"
              disabled={sending || !inputText.trim()}
              className="h-12 px-5 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-semibold text-sm inline-flex items-center gap-2 disabled:opacity-50 transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{t.chat.send}</span>
            </button>
          </div>
          <p className="text-[11px] text-on-surface-variant">{t.chat.disclaimer}</p>
        </form>
      </section>
    </div>
  );
};
