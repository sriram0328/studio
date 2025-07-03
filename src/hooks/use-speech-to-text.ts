
"use client";

import { useState, useEffect, useRef, useCallback } from 'react';

// Define a type for the SpeechRecognition API to avoid 'any'
// and provide some basic type safety for browser-specific APIs.
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
}

interface SpeechRecognitionEvent extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
    readonly error: string;
}

// Get the constructor for the SpeechRecognition API, handling vendor prefixes.
const SpeechRecognitionAPI =
  (typeof window !== 'undefined' &&
  (window.SpeechRecognition || window.webkitSpeechRecognition)) as { new(): SpeechRecognition } | undefined;

type UseSpeechToTextProps = {
  onCommand?: (command: string) => void;
  onTranscript?: (transcript: string) => void;
  onListen?: (isListening: boolean) => void;
};

export function useSpeechToText(props: UseSpeechToTextProps = {}) {
  const [isListening, setIsListening] = useState(false);
  const [hasRecognitionSupport] = useState(!!SpeechRecognitionAPI);
  
  // Refs to hold the latest props and the recognition instance.
  const propsRef = useRef(props);
  propsRef.current = props;
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // Ref to hold the finalized part of the transcript for continuous listening.
  const finalTranscriptRef = useRef('');

  useEffect(() => {
    if (!hasRecognitionSupport) {
      return;
    }

    // Initialize the SpeechRecognition instance.
    recognitionRef.current = new SpeechRecognitionAPI!();
    const recognition = recognitionRef.current;

    const isTranscriptMode = !!propsRef.current.onTranscript;
    const isCommandMode = !!propsRef.current.onCommand;

    // Configure the recognition instance based on the use case.
    recognition.continuous = isTranscriptMode; // Continuous for dictation
    recognition.interimResults = isTranscriptMode; // Get results as they come in
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      propsRef.current.onListen?.(true);
    };

    recognition.onend = () => {
      setIsListening(false);
      propsRef.current.onListen?.(false);

      // For command mode, if the final result wasn't caught in 'onresult',
      // process the final transcript here.
      if (isCommandMode && finalTranscriptRef.current) {
        propsRef.current.onCommand?.(finalTranscriptRef.current);
      }
      
      // Reset for the next session.
      finalTranscriptRef.current = '';
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      // Ignore common, non-critical errors that can interrupt the flow.
      if (event.error !== 'no-speech' && event.error !== 'not-allowed' && event.error !== 'aborted') {
        console.error('Speech recognition error:', event.error);
      }
      setIsListening(false);
      propsRef.current.onListen?.(false);
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      // For TRANSCRIPT mode (dictation)
      if (isTranscriptMode) {
        let interimTranscript = '';
        // Iterate through all results received so far.
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcriptPart = event.results[i][0].transcript;
          // If the result is final, append it to our final transcript ref.
          if (event.results[i].isFinal) {
            finalTranscriptRef.current += transcriptPart;
          } else {
            // Otherwise, it's an interim result.
            interimTranscript += transcriptPart;
          }
        }
        // Update the UI with the combination of final and interim results.
        propsRef.current.onTranscript?.(finalTranscriptRef.current + interimTranscript);
      }

      // For COMMAND mode
      if (isCommandMode) {
          const lastResult = event.results[event.results.length - 1];
          if (lastResult.isFinal) {
              const command = lastResult[0].transcript.trim();
              // Store the command, to be processed on 'onend'
              finalTranscriptRef.current = command;
              // Stop listening immediately after a final command is recognized.
              recognition.stop();
          }
      }
    };

    // Cleanup function to stop recognition and remove listeners.
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current.onstart = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;
      }
    };
  }, [hasRecognitionSupport]); // This effect runs only once on mount.

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      // Crucially, reset the final transcript before starting a new session.
      finalTranscriptRef.current = '';
      propsRef.current.onTranscript?.(''); // Also clear the component's state.

      try {
        recognitionRef.current.start();
      } catch (e) {
        // This can happen if recognition is already started.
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
