import { FaMicrophone } from "react-icons/fa";

function VoiceInput({ setTaskName }) {

  const startListening = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice recognition not supported");
      return;
    }

    const recognition =
      new SpeechRecognition();

      recognition.lang = "eng-US"
      recognition.interimResults = false;
      recognition.maxAlternatives = 1

    recognition.start();

    recognition.onresult = (event) => {
      const text =
        event.results[0][0].transcript;

      setTaskName(text);
    };

    recognition.onerror = () => {
        alert ("Voice recognition failed");
    }
  };

  return (
    <button
      onClick={startListening}
      className="bg-pink-500 text-white px-3 py-3 rounded-lg flex items-center gap-2 whitespace-nowrap"
    >
      <FaMicrophone />
      
    </button>
  );
}

export default VoiceInput;