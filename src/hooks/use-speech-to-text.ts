"use client";

import { useState, useEffect, useRef, useCallback } from 'react';

// Using `any` for SpeechRecognition to avoid TypeScript errors with vendor prefixes
// like `webkitSpeechRecognition`. This is a common practice for browser-specific APIs.
type SpeechRecognition = any;

type UseSpeechToTextProps = {
  onTranscript: (transcript: string) => void;
  onListen: (isListening: boolean) => void;
};

export function useSpeechToText({ onTranscript, onListen }: UseSpeechToTextProps) {
  const [hasRecognitionSupport, setHasRecognitionSupport] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // Initialize SpeechRecognition API
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Defer initialization until after hydration
    setTimeout(() => {
      const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognitionAPI) {
        console.warn('Speech recognition not supported in this browser.');
        setHasRecognitionSupport(false);
        return;
      }

      setHasRecognitionSupport(true);
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let fullTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          fullTranscript += event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            onTranscript(fullTranscript);
          }
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        onListen(false);
      };
      
      recognition.onend = () => {
          onListen(false);
      };

      recognitionRef.current = recognition;
    }, 0);


    // Cleanup: stop recognition if the component unmounts
    return () => {
      recognitionRef.current?.stop();
    };
  }, [onTranscript, onListen]);

  const startListening = useCallback(() => {
    if (recognitionRef.current) {
      onListen(true);
      recognitionRef.current.start();
    }
  }, [onListen]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      // onend will fire, which in turn calls onListen(false)
      recognitionRef.current.stop();
    }
  }, []);

  return {
    startListening,
    stopListening,
    hasRecognitionSupport,
  };
}
