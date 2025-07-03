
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

  // Use a ref to hold the latest props to prevent re-running the main effect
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

    // A single hook instance is either for commands OR for transcription.
    // We check if onTranscript is provided to determine the mode.
    const isTranscriptMode = !!propsRef.current.onTranscript;
    recognition.continuous = isTranscriptMode;
    recognition.interimResults = isTranscriptMode;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      finalTranscriptRef.current = '';
      setIsListening(true);
      propsRef.current.onListen?.(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0].transcript)
        .join('');
      
      finalTranscriptRef.current = transcript;

      if (propsRef.current.onTranscript) {
        propsRef.current.onTranscript(transcript);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      propsRef.current.onListen?.(false);
      if (propsRef.current.onCommand && finalTranscriptRef.current) {
        propsRef.current.onCommand(finalTranscriptRef.current.trim());
      }
    };

    recognition.onerror = (event: any) => {
      if (event.error !== 'no-speech' && event.error !== 'not-allowed') {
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
  }, []); // IMPORTANT: Empty dependency array means this runs only once.

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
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
