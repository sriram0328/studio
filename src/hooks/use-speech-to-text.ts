"use client";

import { useState, useEffect, useRef, useCallback } from 'react';

type SpeechRecognition = any;

type UseSpeechToTextProps = {
  onCommand: (command: string) => void;
};

export function useSpeechToText({ onCommand }: UseSpeechToTextProps) {
  const [isListening, setIsListening] = useState(false);
  const [hasRecognitionSupport, setHasRecognitionSupport] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const finalTranscriptRef = useRef('');

  useEffect(() => {
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      console.warn('Speech recognition not supported in this browser.');
      setHasRecognitionSupport(false);
      return;
    }

    setHasRecognitionSupport(true);
    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      finalTranscriptRef.current = '';
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const last = event.results.length - 1;
      const transcript = event.results[last][0].transcript.trim();
      finalTranscriptRef.current = transcript;
    };

    recognition.onerror = (event: any) => {
      setIsListening(false);
      if (event.error === 'no-speech' || event.error === 'audio-capture' || event.error === 'not-allowed' || event.error === 'network') {
        console.warn(`Speech recognition error: ${event.error}.`);
      } else {
        console.error('Speech recognition error:', event.error);
      }
    };
    
    recognition.onend = () => {
      setIsListening(false);
      if (finalTranscriptRef.current) {
        onCommand(finalTranscriptRef.current);
      }
    };

    recognitionRef.current = recognition;

    return () => {
      recognitionRef.current?.stop();
    };
  }, [onCommand]);

  const startListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.log('Could not start speech recognition', e);
        setIsListening(false);
      }
    }
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch(e) {
        console.log('Could not stop speech recognition', e);
      }
    }
  }, []);

  return {
    isListening,
    startListening,
    stopListening,
    hasRecognitionSupport,
  };
}
