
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
    // Check for API support on the client after mount to avoid hydration errors.
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      console.warn('Speech recognition not supported in this browser.');
      setHasRecognitionSupport(false);
      return;
    }

    setHasRecognitionSupport(true);
    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = false; // This is the key change: process a single utterance.
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      // Get the full transcript from all result chunks
      const transcript = Array.from(event.results)
        .map((result: any) => result[0])
        .map((result: any) => result.transcript)
        .join('');
      onTranscript(transcript);
    };

    recognition.onerror = (event: any) => {
      if (event.error === 'no-speech' || event.error === 'audio-capture' || event.error === 'not-allowed') {
        console.warn(`Speech recognition error: ${event.error}. This can happen if microphone permissions are denied, or if you stop speaking before the recognition is complete.`);
      } else {
        console.error('Speech recognition error:', event.error);
      }
      // `onend` will also fire, which will set listening to false.
    };
    
    recognition.onend = () => {
        onListen(false);
    };

    recognitionRef.current = recognition;

    // Cleanup: stop recognition if the component unmounts
    return () => {
      recognitionRef.current?.stop();
    };
  }, [onTranscript, onListen]);

  const startListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        onListen(true);
        recognitionRef.current.start();
      } catch (e) {
        // Could be that recognition is already started. This is not expected with continuous=false.
        console.log('Could not start speech recognition', e);
        onListen(false);
      }
    }
  }, [onListen]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        // This will trigger onend, which in turn calls onListen(false)
        recognitionRef.current.stop();
      } catch(e) {
        console.log('Could not stop speech recognition', e);
      }
    }
  }, []);

  return {
    startListening,
    stopListening,
    hasRecognitionSupport,
  };
}
