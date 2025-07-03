
"use client";

import { useState, useEffect, useRef, useCallback } from 'react';

// Define a type for the SpeechRecognition API to avoid 'any'
// and provide some basic type safety for browser-specific APIs.
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
}

interface SpeechRecognitionEvent extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
    readonly error: string;
}

type UseSpeechToTextProps = {
  onCommand?: (command: string) => void;
  onTranscript?: (transcript: string) => void;
  onListen?: (isListening: boolean) => void;
};

export function useSpeechToText(props: UseSpeechToTextProps = {}) {
  const [isListening, setIsListening] = useState(false);
  // Default to false and update in useEffect to prevent hydration mismatch.
  const [hasRecognitionSupport, setHasRecognitionSupport] = useState(false);
  
  const propsRef = useRef(props);
  propsRef.current = props;
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // Check for SpeechRecognition support on the client-side after mount.
  useEffect(() => {
    if (typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
      setHasRecognitionSupport(true);
    }
  }, []);

  // This effect sets up and tears down the recognition instance.
  useEffect(() => {
    if (!hasRecognitionSupport) {
      return;
    }

    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognitionAPI();
    const recognition = recognitionRef.current;

    const isTranscriptMode = !!propsRef.current.onTranscript;
    const isCommandMode = !!propsRef.current.onCommand;

    recognition.continuous = isTranscriptMode;
    recognition.interimResults = isTranscriptMode;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      propsRef.current.onListen?.(true);
    };

    recognition.onend = () => {
      setIsListening(false);
      propsRef.current.onListen?.(false);
      // For command mode, we process the result in onresult and stop there.
      // For transcript mode, onend just signifies the end of a session.
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error !== 'no-speech' && event.error !== 'not-allowed' && event.error !== 'aborted') {
        console.error('Speech recognition error:', event.error);
      }
      setIsListening(false);
      propsRef.current.onListen?.(false);
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let final_transcript = '';
      let interim_transcript = '';

      // This is the key change: we iterate through the *entire* results list
      // every single time, rebuilding the transcript from scratch.
      // This prevents any duplication.
      for (let i = 0; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final_transcript += event.results[i][0].transcript;
        } else {
          interim_transcript += event.results[i][0].transcript;
        }
      }

      const fullTranscript = (final_transcript + interim_transcript).trim();

      // Handle continuous transcription for form inputs
      if (isTranscriptMode) {
        propsRef.current.onTranscript?.(fullTranscript);
      }

      // Handle single command mode for navigation
      const lastResult = event.results[event.results.length - 1];
      if (isCommandMode && lastResult.isFinal) {
        const command = lastResult[0].transcript.trim();
        propsRef.current.onCommand?.(command);
        recognition.stop(); // Stop immediately after a command is finalized.
      }
    };

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current.onstart = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;
      }
    };
  }, [hasRecognitionSupport]);

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      // Clear previous transcript before starting a new session.
      // This is critical to prevent old text from reappearing.
      propsRef.current.onTranscript?.('');
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error('Could not start speech recognition', e);
      }
    }
  }, [isListening]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.error('Could not stop speech recognition', e);
      }
    }
  }, [isListening]);

  return {
    isListening,
    startListening,
    stopListening,
    hasRecognitionSupport,
  };
}
