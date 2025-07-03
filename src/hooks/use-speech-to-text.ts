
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

  // Use a ref for props to avoid re-running the effect when props change.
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
      setIsListening(true);
      propsRef.current.onListen?.(true);
    };

    recognition.onresult = (event: any) => {
      let final_transcript = '';
      let interim_transcript = '';

      // Rebuild the full transcript from the results list on every event.
      // This is more robust than trying to piece together final and interim parts.
      for (let i = 0; i < event.results.length; ++i) {
        const transcript_part = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final_transcript += transcript_part;
        } else {
          interim_transcript += transcript_part;
        }
      }
      
      if (isTranscriptMode) {
        propsRef.current.onTranscript?.(final_transcript + interim_transcript);
      }

      // Command mode only cares about the final transcript.
      // This will fire when a final result is available.
      if (isCommandMode && final_transcript) {
        propsRef.current.onCommand?.(final_transcript.trim());
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      propsRef.current.onListen?.(false);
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
        recognitionRef.current.stop();
      }
    };
  }, []); // This effect should only run once.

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
