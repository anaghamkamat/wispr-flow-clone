declare global {
  interface Window {
    deepgramSocket?: WebSocket;
    deepgramReady?: boolean;
  }
}

export async function startDeepgram(
  onTranscript: (text: string) => void
) {
  const key = import.meta.env.VITE_DEEPGRAM_API_KEY;

  if (!key) {
    console.error("❌ Deepgram API key missing");
    return;
  }

  window.deepgramReady = false;

  const url =
    "wss://api.deepgram.com/v1/listen" +
    "?encoding=linear16" +
    "&sample_rate=16000" +
    "&language=en" +
    "&punctuate=true" +
    `&access_token=${key}`;

  const socket = new WebSocket(url);

  socket.onopen = () => {
    console.log("✅ Deepgram WebSocket connected");
    window.deepgramReady = true;
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    const transcript =
      data.channel?.alternatives?.[0]?.transcript;

    if (transcript && data.is_final) {
      onTranscript(transcript);
    }
  };

  socket.onerror = (err) => {
    console.error("❌ Deepgram socket error", err);
  };

  socket.onclose = () => {
    console.log("🔌 Deepgram socket closed");
    window.deepgramReady = false;
  };

  window.deepgramSocket = socket;
}

export function stopDeepgram() {
  window.deepgramSocket?.close();
  window.deepgramSocket = undefined;
  window.deepgramReady = false;
}
