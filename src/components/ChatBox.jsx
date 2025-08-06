// src/components/ChatBox.jsx
import React, { useState } from "react";

const ChatBox = () => {
  const [userInput, setUserInput] = useState("");
  const [response, setResponse] = useState("");
  const [listening, setListening] = useState(false);

  const synth = window.speechSynthesis;
  const recognition =
    "webkitSpeechRecognition" in window
      ? new webkitSpeechRecognition()
      : null;

  const startListening = () => {
    if (!recognition) return alert("Speech recognition not supported.");
    recognition.lang = "bn-BD";
    recognition.start();
    setListening(true);

    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;
      setUserInput(transcript);
      await handleSend(transcript);
      setListening(false);
    };
  };

  const handleSend = async (input) => {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });
    const data = await res.json();
    setResponse(data.reply);
    speakBangla(data.reply);
  };

  const speakBangla = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "bn-BD";
    synth.speak(utterance);
  };

  return (
    <div>
      <h2>📿 ইসলামিক হাদিস চ্যাটবট</h2>
      <button onClick={startListening}>
        🎙️ {listening ? "শোনা হচ্ছে..." : "ভয়েস ইনপুট দিন"}
      </button>
      <p>আপনার প্রশ্ন: {userInput}</p>
      <p>উত্তর: {response}</p>
    </div>
  );
};

export default ChatBox;
