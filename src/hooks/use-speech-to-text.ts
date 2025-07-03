
"use client";

import { useState, useEffect, useRef, useCallback } from 'react';

type SpeechRecognition = any; // To avoid TypeScript errors for browser-specific APIs

type UseSpeechToTextProps = {
  onCommand?: (command: string) => void;
  onTranscript?: (transcript: string) => void;
  onListen?: (isListening: boolean) => void;
};

export function useSpeechToText(props: UseSpeechToTextProps = {}) {
  const [isListening, setIsListening] = useState(false);
  const [hasRecognitionSupport, setHasRecognitionSupport] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // Use a ref for props to avoid re-running the effect, which would re-create the SpeechRecognition instance.
  const propsRef = useRef(props);
  propsRef.current = props;

  // Use a ref to hold the transcript for command mode, to be processed on 'end'.
  const commandTranscriptRef = useRef('');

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
    
    // Configure recognition based on the mode.
    // Transcript mode needs continuous updates.
    // Command mode listens for a single utterance.
    recognition.continuous = isTranscriptMode;
    recognition.interimResults = isTranscriptMode;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      propsRef.current.onListen?.(true);
    };

    recognition.onresult = (event: any) => {
      // Logic for TRANSCRIPTION mode (e.g., in-component mics)
      if (isTranscriptMode) {
        const fullTranscript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        propsRef.current.onTranscript?.(fullTranscript);
        return;
      }
      
      // Logic for COMMAND mode (e.g., navbar mic)
      if (isCommandMode) {
        const lastResult = event.results[event.results.length - 1];
        if (lastResult.isFinal) {
          commandTranscriptRef.current = lastResult[0].transcript.trim();
        }
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      propsRef.current.onListen?.(false);
      
      // In command mode, process the final transcript when listening stops.
      if (isCommandMode && commandTranscriptRef.current) {
        propsRef.current.onCommand?.(commandTranscriptRef.current);
      }
      
      // Clear the ref for the next command session.
      commandTranscriptRef.current = '';
    };

    recognition.onerror = (event: any) => {
      // Ignore common, non-critical errors.
      if (event.error !== 'no-speech' && event.error !== 'not-allowed' && event.error !== 'aborted') {
        console.error('Speech recognition error:', event.error);
      }
      setIsListening(false);
      propsRef.current.onListen?.(false);
    };

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onstart = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.stop();
      }
    };
  }, []); // This effect should run only once.

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      // Always clear the previous transcript before starting a new session.
      if (propsRef.current.onTranscript) {
        propsRef.current.onTranscript('');
      }
      commandTranscriptRef.current = '';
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
