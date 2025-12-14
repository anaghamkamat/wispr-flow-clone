let audioContext: AudioContext | null = null;
let processor: ScriptProcessorNode | null = null;
let source: MediaStreamAudioSourceNode | null = null;
let stream: MediaStream | null = null;

function floatTo16BitPCM(input: Float32Array) {
  const buffer = new ArrayBuffer(input.length * 2);
  const view = new DataView(buffer);

  let offset = 0;
  for (let i = 0; i < input.length; i++, offset += 2) {
    let sample = Math.max(-1, Math.min(1, input[i]));
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
  }
  return buffer;
}

export async function startMic(
  onAudio: (data: ArrayBuffer) => void
) {
  stream = await navigator.mediaDevices.getUserMedia({ audio: true });

  audioContext = new AudioContext({ sampleRate: 16000 });
  source = audioContext.createMediaStreamSource(stream);
  processor = audioContext.createScriptProcessor(4096, 1, 1);

  processor.onaudioprocess = (e) => {
    const input = e.inputBuffer.getChannelData(0);
    const pcm = floatTo16BitPCM(input);
    onAudio(pcm);
  };

  source.connect(processor);
  processor.connect(audioContext.destination);
}

export function stopMic() {
  processor?.disconnect();
  source?.disconnect();
  audioContext?.close();

  stream?.getTracks().forEach((t) => t.stop());

  processor = null;
  source = null;
  audioContext = null;
  stream = null;
}
