import { useRef, useState } from "react";

function App() {
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    setTranscript("");
    setRecording(true);

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    // IMPORTANT: Do NOT force mimeType
    const mediaRecorder = new MediaRecorder(stream);

    mediaRecorderRef.current = mediaRecorder;
    audioChunksRef.current = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        audioChunksRef.current.push(event.data);
      }
    };

    mediaRecorder.start();
  };

  const stopRecording = async () => {
    setRecording(false);

    const mediaRecorder = mediaRecorderRef.current;
    if (!mediaRecorder) return;

    mediaRecorder.stop();

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunksRef.current);

      const apiKey = import.meta.env.VITE_DEEPGRAM_API_KEY;

      const response = await fetch(
        "https://api.deepgram.com/v1/listen?model=nova-2&punctuate=true&language=en",
        {
          method: "POST",
          headers: {
            Authorization: `Token ${apiKey}`,
            // ❌ DO NOT set Content-Type manually
          },
          body: audioBlob,
        }
      );

      const data = await response.json();
      console.log("Deepgram response:", data);

      const text =
        data.results?.channels?.[0]?.alternatives?.[0]?.transcript;

      if (text && text.trim().length > 0) {
        setTranscript(text);
      } else {
        setTranscript("[No speech detected]");
      }
    };
  };

  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h2>🎤 Voice to Text</h2>

      <button
        onMouseDown={startRecording}
        onMouseUp={stopRecording}
        style={{
          padding: "12px 24px",
          fontSize: 16,
          background: recording ? "#ff4d4d" : "#4caf50",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        {recording ? "Recording..." : "Hold to Talk"}
      </button>

      <textarea
        value={transcript}
        readOnly
        placeholder="Your speech will appear here..."
        rows={6}
        style={{
          width: "100%",
          marginTop: 20,
          padding: 12,
          fontSize: 14,
          borderRadius: 6,
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}

export default App;
