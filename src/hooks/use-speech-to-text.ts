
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

  // This ref will hold the final, confirmed transcript for use in command mode.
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

    recognition.continuous = isTranscriptMode;
    recognition.interimResults = isTranscriptMode;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      propsRef.current.onListen?.(true);
    };

    recognition.onresult = (event: any) => {
      // Rebuild the transcript from scratch on every result event.
      // This is the most robust way to prevent duplication.
      let final_transcript = '';
      let interim_transcript = '';

      for (let i = 0; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final_transcript += event.results[i][0].transcript;
        } else {
          interim_transcript += event.results[i][0].transcript;
        }
      }

      // Store the final part for command mode usage in onend.
      commandTranscriptRef.current = final_transcript.trim();

      // In transcript mode, update the UI with the full, combined transcript.
      if (isTranscriptMode) {
        propsRef.current.onTranscript?.((final_transcript + interim_transcript).trim());
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      propsRef.current.onListen?.(false);
      
      // In command mode, process the final transcript when listening stops.
      if (isCommandMode && commandTranscriptRef.current) {
        propsRef.current.onCommand?.(commandTranscriptRef.current);
      }
      
      // Clear the ref for the next session.
      commandTranscriptRef.current = '';
    };

    recognition.onerror = (event: any) => {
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
  }, []); // Effect runs only once on mount.

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      // Clear any previous transcript before starting.
      commandTranscriptRef.current = '';
      if (propsRef.current.onTranscript) {
        propsRef.current.onTranscript('');
      }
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
