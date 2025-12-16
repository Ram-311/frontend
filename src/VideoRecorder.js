import React, { useRef, useState } from "react";

export default function VideoRecorder({ onStop }) {
  const videoRef = useRef(null);
  const [recorder, setRecorder] = useState(null);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    videoRef.current.srcObject = stream;
    videoRef.current.play();

    const mediaRecorder = new MediaRecorder(stream);
    const chunks = [];

    mediaRecorder.ondataavailable = e => chunks.push(e.data);
    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/webm" });
      onStop(blob);
    };

    mediaRecorder.start();
    setRecorder(mediaRecorder);
  };

  const stopRecording = () => {
    if (!recorder) return; // <-- safety check
    recorder.stop();
    recorder.stream.getTracks().forEach(track => track.stop());
    setRecorder(null);
  };
  

  return (
    <div>
      <video ref={videoRef} width="320" height="240" autoPlay muted />
      <div>
        <button onClick={startRecording}>Start</button>
        <button onClick={stopRecording}>Stop</button>
      </div>
    </div>
  );
}
