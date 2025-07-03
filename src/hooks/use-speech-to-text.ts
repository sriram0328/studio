
"use client";

import { useState, useEffect, useRef, useCallback } from 'react';

type SpeechRecognition = any;

type UseSpeechToTextProps = {
  onCommand?: (command: string) => void;
  onTranscript?: (transcript: string) => void;
  onListen?: (isListening: boolean) => void;
};

export function useSpeechToText(props: UseSpeechToTextProps = {}) {
  const [isListening, setIsListening] = useState(false);
  const [hasRecognitionSupport, setHasRecognitionSupport] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const finalTranscriptRef = useRef('');

  const propsRef = useRef(props);
  propsRef.current = props;

  useEffect(() => {
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      setHasRecognitionSupport(false);
      return;
    }

    setHasRecognitionSupport(true);
    const recognition = new SpeechRecognitionAPI();
    recognitionRef.current = recognition;

    const isTranscriptMode = !!propsRef.current.onTranscript;
    const isCommandMode = !!propsRef.current.onCommand;

    recognition.continuous = isTranscriptMode;
    recognition.interimResults = isTranscriptMode;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      finalTranscriptRef.current = '';
      setIsListening(true);
      propsRef.current.onListen?.(true);
    };

    recognition.onresult = (event: any) => {
      let interimTranscript = '';
      
      // Iterate through all results from the current recognition session
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcriptPart = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          // Once a part is final, append it to our ref
          finalTranscriptRef.current += transcriptPart;
        } else {
          // Otherwise, it's an interim result
          interimTranscript += transcriptPart;
        }
      }

      // For transcription, we want to show the stable final parts plus the current interim part.
      if (isTranscriptMode) {
        const fullTranscript = finalTranscriptRef.current + interimTranscript;
        propsRef.current.onTranscript?.(fullTranscript);
      }
      
      // For commands, we only care about the final transcript.
      const lastResultWasFinal = event.results[event.results.length - 1].isFinal;
      if (isCommandMode && lastResultWasFinal) {
        propsRef.current.onCommand?.(finalTranscriptRef.current.trim());
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      propsRef.current.onListen?.(false);
    };

    recognition.onerror = (event: any) => {
      if (event.error !== 'no-speech' && event.error !== 'not-allowed' && event.error !== 'network') {
        console.error('Speech recognition error:', event.error);
      }
      setIsListening(false);
      propsRef.current.onListen?.(false);
    };

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      try {
        finalTranscriptRef.current = ''; // Reset transcript on new start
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
