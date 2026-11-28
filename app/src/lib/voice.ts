// Phase 3: text -> speech (OpenAI gpt-4o-mini-tts) -> word timestamps (Whisper).
import { openaiKey } from "./openai";
import type { Word } from "./jobs";

// The one-pager asks for "slightly faster than natural" pacing; 1.1 sounded right in the spike.
const SPEED = 1.1;

/** speed: 1.1 for Social reels; Student videos use a calmer 1.0 (lengthFor in script-checks). */
export async function textToSpeech(text: string, speed = SPEED): Promise<Buffer> {
  const res = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: { Authorization: `Bearer ${openaiKey()}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.OPENAI_TTS_MODEL || "gpt-4o-mini-tts",
      voice: process.env.OPENAI_TTS_VOICE || "cedar",
      input: text,
      speed,
      response_format: "mp3",
    }),
  });
  if (!res.ok) throw new Error(`TTS failed: ${res.status} ${await res.text()}`);
  return Buffer.from(await res.arrayBuffer());
}

export async function transcribeWords(audio: Buffer, script: string): Promise<{ duration: number; words: Word[] }> {
  const form = new FormData();
  form.append("file", new Blob([new Uint8Array(audio)], { type: "audio/mpeg" }), "segment.mp3");
  form.append("model", "whisper-1");
  form.append("response_format", "verbose_json");
  form.append("timestamp_granularities[]", "word");
  // Passing the known script nudges Whisper to spell words (and numbers) the same way.
  form.append("prompt", script);

  const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
    method: "POST",
    headers: { Authorization: `Bearer ${openaiKey()}` },
    body: form,
  });
  if (!res.ok) throw new Error(`Whisper failed: ${res.status} ${await res.text()}`);
  const json = await res.json();
  return { duration: json.duration, words: json.words ?? [] };
}
