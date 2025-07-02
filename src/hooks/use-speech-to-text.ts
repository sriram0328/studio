"use client";

import { useState, useEffect, useRef, useCallback } from 'react';

type SpeechRecognition = any;

// Make all props optional to support different use cases.
type UseSpeechToTextProps = {
  onCommand?: (command: string) => void;
  onTranscript?: (transcript: string) => void;
  onListen?: (isListening: boolean) => void;
};

export function useSpeechToText({ onCommand, onTranscript, onListen }: UseSpeechToTextProps = {}) {
  const [isListening, setIsListening] = useState(false);
  const [hasRecognitionSupport, setHasRecognitionSupport] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const transcriptRef = useRef('');

  const handleListen = useCallback((listening: boolean) => {
    setIsListening(listening);
    onListen?.(listening);
  }, [onListen]);

  useEffect(() => {
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      setHasRecognitionSupport(false);
      return;
    }

    setHasRecognitionSupport(true);
    const recognition = new SpeechRecognitionAPI();
    recognitionRef.current = recognition;

    // Use continuous mode for transcription, single-shot for commands.
    const isTranscriptMode = !!onTranscript;
    recognition.continuous = isTranscriptMode;
    recognition.interimResults = isTranscriptMode;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      transcriptRef.current = '';
      handleListen(true);
    };

    recognition.onresult = (event: any) => {
      let interim = '';
      let final = transcriptRef.current;
      
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }
      
      transcriptRef.current = final;
      
      if (onTranscript) {
        onTranscript(final + interim);
      }
    };

    recognition.onerror = (event: any) => {
      if (event.error !== 'no-speech' && event.error !== 'not-allowed') {
        console.error('Speech recognition error:', event.error);
      }
      handleListen(false);
    };
    
    recognition.onend = () => {
      handleListen(false);
      if (onCommand && transcriptRef.current) {
        onCommand(transcriptRef.current.trim());
      }
    };

    return () => {
      recognition.stop();
    };
  }, [onCommand, onTranscript, handleListen]);

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      try {
        transcriptRef.current = '';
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
