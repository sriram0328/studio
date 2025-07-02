"use client";

import { useState, useEffect, useRef, useCallback } from 'react';

// Using `any` for SpeechRecognition to avoid TypeScript errors with vendor prefixes
// like `webkitSpeechRecognition`. This is a common practice for browser-specific APIs.
type SpeechRecognition = any;

type UseSpeechToTextProps = {
  onCommand: (command: string) => void;
  onListenChange: (isListening: boolean) => void;
};

export function useSpeechToText({ onCommand, onListenChange }: UseSpeechToTextProps) {
  const [hasRecognitionSupport, setHasRecognitionSupport] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const finalTranscriptRef = useRef('');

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
    recognition.continuous = false;
    // Set interimResults to false to get a single, final transcript.
    // This simplifies command processing.
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      finalTranscriptRef.current = '';
      onListenChange(true);
    };

    recognition.onresult = (event: any) => {
      // Get the final transcript.
      const last = event.results.length - 1;
      const transcript = event.results[last][0].transcript.trim();
      finalTranscriptRef.current = transcript;
    };

    recognition.onerror = (event: any) => {
      if (event.error === 'no-speech' || event.error === 'audio-capture' || event.error === 'not-allowed' || event.error === 'network') {
        // Log less critical errors as warnings instead of errors.
        console.warn(`Speech recognition error: ${event.error}.`);
      } else {
        console.error('Speech recognition error:', event.error);
      }
    };
    
    recognition.onend = () => {
      onListenChange(false);
      // Fire the onCommand callback with the final transcript when recognition ends.
      if (finalTranscriptRef.current) {
        onCommand(finalTranscriptRef.current);
      }
    };

    recognitionRef.current = recognition;

    // Cleanup: stop recognition if the component unmounts
    return () => {
      recognitionRef.current?.stop();
    };
  }, [onCommand, onListenChange]);

  const startListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        // The onstart event will handle setting the listening state.
        recognitionRef.current.start();
      } catch (e) {
        // Could be that recognition is already running.
        console.log('Could not start speech recognition', e);
        onListenChange(false);
      }
    }
  }, [onListenChange]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        // This will trigger onend, which handles the rest.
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
