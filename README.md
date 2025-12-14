# Voice-to-Text Desktop App (Wispr Flow Clone)

This project is a functional clone of **Wispr Flow**, built as a cross-platform
desktop application using **Tauri** and **Deepgram**.  
The focus of this implementation is the **core voice-to-text workflow**
rather than UI polish.

---

## 🎯 Project Overview

The application provides a **push-to-talk voice input experience** that captures
audio from the user’s microphone and converts speech into text using
Deepgram’s speech recognition API.

This project demonstrates how to build an **AI-powered desktop application**
with reliable audio capture, transcription, and clean code structure.

---

## 🛠 Tech Stack

- **Tauri** – Cross-platform desktop framework (Windows, macOS, Linux)
- **React + TypeScript** – Frontend UI and state management
- **Deepgram API** – Speech-to-text transcription
- **MediaRecorder API** – Microphone audio capture

---

## ✨ Features

- Push-to-talk voice input
- Microphone permission handling
- Near real-time speech-to-text transcription
- Clear recording state feedback
- Transcribed text display

---

## 🧱 Architecture & Design Decisions

- **UI Layer (React)**  
  Handles user interaction and displays transcription results.

- **Audio Capture**  
  Uses the browser’s MediaRecorder API to capture microphone input.

- **Transcription Service**  
  Audio is sent to Deepgram’s `/listen` REST endpoint for transcription.

### Why REST Instead of WebSockets?

While Deepgram supports real-time WebSocket streaming, authenticated WebSocket
connections are unreliable in desktop WebView environments (such as Tauri on
Windows).  
To ensure stability and reliability, this project uses Deepgram’s REST API for
**near real-time transcription**, which is fully supported and production-ready.

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js
- Rust (for Tauri)
- Deepgram API key

### Steps

1. Clone the repository
2. Create a `.env` file in the project root:
3. Install dependencies:
4. Run the application:


---

## 🧪 Usage

1. Launch the desktop app
2. Hold the **“Hold to Talk”** button
3. Speak clearly into the microphone
4. Release the button
5. View the transcribed text in the text area

---

## ⚠ Known Limitations

- Near real-time transcription (not word-by-word streaming)
- No background noise suppression
- Minimal UI styling (intentional for this assignment)

---

## 🎥 Demo

A demo video is included showing:
- Push-to-talk interaction
- Audio recording
- Speech-to-text transcription working end-to-end

---

## 📌 Notes

This project prioritizes **functionality, reliability, and clean architecture**
over visual polish, in line with the assignment requirements.
