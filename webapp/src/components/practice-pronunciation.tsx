'use client';

import { useCallback, useMemo, useState } from 'react';

const GREETING_TEXT = 'আসসালামু আলাইকুম';

export function PracticePronunciation() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSpeechSupported = useMemo(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window,
    []
  );

  const handleSpeak = useCallback(() => {
    if (!isSpeechSupported) {
      setError('Speech synthesis is not supported in this browser.');
      return;
    }

    try {
      const synth = window.speechSynthesis;
      synth.cancel();

      const utterance = new SpeechSynthesisUtterance(GREETING_TEXT);
      utterance.lang = 'bn-BD';
      utterance.pitch = 0.95;
      utterance.rate = 0.95;

      utterance.onstart = () => {
        setError(null);
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setError('Unable to play pronunciation right now.');
      };

      synth.speak(utterance);
    } catch (synthesisError) {
      console.error(synthesisError);
      setError('Unable to play pronunciation right now.');
      setIsSpeaking(false);
    }
  }, [isSpeechSupported]);

  return (
    <div className="rounded-3xl border border-emerald-200 bg-white/70 p-8 shadow-lg shadow-emerald-200/40 backdrop-blur">
      <h2 className="text-2xl font-semibold text-emerald-900">
        উচ্চারণ অনুশীলন
      </h2>
      <p className="mt-3 text-base leading-relaxed text-emerald-800/90">
        একটি শান্ত স্থানে শ্বাস নেওয়ার পর ধীরে ধীরে উচ্চারণ করুন। উচ্চারণ শুনতে
        প্লে বোতামে চাপ দিন এবং তারপর নিজের কণ্ঠে পুনরাবৃত্তি করুন।
      </p>
      <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row">
        <span className="rounded-full bg-emerald-100 px-5 py-2 text-lg font-medium text-emerald-900">
          {GREETING_TEXT}
        </span>
        <button
          onClick={handleSpeak}
          className="flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          {isSpeaking ? 'প্লেয়িং...' : 'উচ্চারণ শুনুন'}
        </button>
      </div>
      {error && (
        <p className="mt-4 text-sm font-medium text-rose-600">
          {error} দয়া করে অন্য ব্রাউজার ব্যবহার করুন অথবা শব্দ বন্ধ করে আবার
          চেষ্টা করুন।
        </p>
      )}
      <ul className="mt-6 list-disc space-y-2 pl-6 text-sm text-emerald-800/80">
        <li>আলবাৎ উচ্চারণ শেষে একটি উষ্ণ হাসি যোগ করুন।</li>
        <li>
          সাড়া হিসেবে বলুন <strong>“ওয়া আলাইকুমুস সালাম”</strong> – এর অর্থ
          “আপনার উপরও শান্তি বর্ষিত হোক”।
        </li>
        <li>সম্মুখে থাকা ব্যক্তির চোখে চোখ রেখে অভিবাদন জানান।</li>
      </ul>
    </div>
  );
}

