/**
 * File: src/hooks/useSpeechTools.ts
 * Responsibility: Multilingual Web Speech API hook providing browser-native voice input
 * (SpeechRecognition in en-IN, hi-IN, kn-IN) and text-to-speech read-aloud (speechSynthesis)
 * with graceful feature detection and automatic cleanup.
 * Feature: Multilingual Voice Accessibility.
 * Dependencies: React, src/types/index.ts.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Language } from '../types/index.ts';

const SPEECH_LOCALE: Record<Language, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  kn: 'kn-IN',
  ta: 'ta-IN',
  te: 'te-IN',
  mr: 'mr-IN',
  bn: 'bn-IN',
};

interface BrowserSpeechRecognitionEvent extends Event {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [altIndex: number]: { transcript: string };
    };
  };
}

interface BrowserSpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface BrowserSpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

/**
 * Provides multilingual voice dictation (SpeechRecognition) and spoken playback (speechSynthesis).
 */
export function useSpeechTools(language: Language) {
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  const canRecognize = Boolean(getSpeechRecognitionCtor());
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stopListening = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore stop errors if already stopped
    }
    recognitionRef.current = null;
    setIsListening(false);
  }, []);

  const startListening = useCallback(
    (onTranscript: (text: string) => void) => {
      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        setSpeechError('Voice input is not supported in this browser.');
        return;
      }

      if (isListening) {
        stopListening();
        return;
      }

      setSpeechError(null);
      try {
        const recognition = new Ctor();
        recognition.lang = SPEECH_LOCALE[language] || 'en-IN';
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        recognition.onresult = (event) => {
          let transcript = '';
          for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i]?.[0]?.transcript || '';
          }
          if (transcript.trim()) {
            onTranscript(transcript.trim());
          }
        };

        recognition.onerror = (event) => {
          if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            setSpeechError('Microphone permission was denied. Please allow microphone access to use voice input.');
          } else if (event.error !== 'no-speech' && event.error !== 'aborted') {
            setSpeechError('Could not capture audio clearly. Please try again.');
          }
          setIsListening(false);
          recognitionRef.current = null;
        };

        recognition.onend = () => {
          setIsListening(false);
          recognitionRef.current = null;
        };

        recognitionRef.current = recognition;
        setIsListening(true);
        recognition.start();
      } catch {
        setSpeechError('Unable to start voice recognition on this device.');
        setIsListening(false);
      }
    },
    [isListening, language, stopListening]
  );

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  const toggleSpeak = useCallback(
    (id: string, text: string, overrideLang?: Language) => {
      if (!canSpeak) return;
      if (speakingId === id) {
        stopSpeaking();
        return;
      }

      window.speechSynthesis.cancel();
      const targetLang = SPEECH_LOCALE[overrideLang || language] || 'en-IN';
      const utterance = new SpeechSynthesisUtterance(text.slice(0, 3000));
      utterance.lang = targetLang;
      utterance.rate = 0.96;

      // Pick best matching installed voice when available
      const voices = window.speechSynthesis.getVoices();
      const langPrefix = targetLang.split('-')[0].toLowerCase();
      const matchedVoice =
        voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);

      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    },
    [canSpeak, language, speakingId, stopSpeaking]
  );

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.abort();
      } catch {
        // Ignore cleanup errors
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return {
    canRecognize,
    canSpeak,
    isListening,
    speechError,
    speakingId,
    startListening,
    stopListening,
    toggleSpeak,
    stopSpeaking,
  };
}
