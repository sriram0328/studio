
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

  // Use a ref for props to avoid re-running the effect when props change,
  // preventing re-initialization of the SpeechRecognition instance.
  const propsRef = useRef(props);
  propsRef.current = props;
  
  // This ref will hold the transcript that has been finalized.
  const finalTranscriptRef = useRef('');

  useEffect(() => {
    // Check for browser support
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

    // Configure recognition based on the mode
    recognition.continuous = isTranscriptMode; // Keep listening in transcript mode
    recognition.interimResults = isTranscriptMode; // Get results as they come in
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      propsRef.current.onListen?.(true);
    };

    recognition.onresult = (event: any) => {
      let interim_transcript = '';

      // The `resultIndex` tells us where the new results begin.
      // We process from there to the end of the results list.
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcript_part = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          // If a result is final, append it to our stored final transcript.
          finalTranscriptRef.current += transcript_part;
        } else {
          // Otherwise, it's an interim result.
          interim_transcript += transcript_part;
        }
      }

      // In transcript mode, update the UI with the combination of final and interim results.
      if (isTranscriptMode) {
        propsRef.current.onTranscript?.(finalTranscriptRef.current + interim_transcript);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      propsRef.current.onListen?.(false);
      
      // In command mode, we only care about the final transcript after listening stops.
      if (isCommandMode && finalTranscriptRef.current) {
        propsRef.current.onCommand?.(finalTranscriptRef.current.trim());
      }
    };

    recognition.onerror = (event: any) => {
      // Ignore common, non-critical errors.
      if (event.error !== 'no-speech' && event.error !== 'not-allowed' && event.error !== 'aborted') {
        console.error('Speech recognition error:', event.error);
      }
      setIsListening(false);
      propsRef.current.onListen?.(false);
    };

    // Cleanup: ensure recognition stops if the component unmounts.
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []); // This effect should only run once to initialize the recognition object.

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      // Reset the final transcript at the beginning of a new listening session.
      finalTranscriptRef.current = ''; 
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
