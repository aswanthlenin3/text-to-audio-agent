import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [audioUrl, setAudioUrl] = useState("");

  const convertText = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/convert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        alert("Error converting text");
        return;
      }

      // If user typed EXIT, backend responds with JSON (not audio)
      if (text.toLowerCase() === "exit") {
        alert("Agent Stopped");
        return;
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const handleExit = async () => {
    await fetch("http://127.0.0.1:8000/exit", {
      method: "POST",
    });
    alert("Agent Stopped");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Text to Audio Converter</h1>

      <textarea
        rows="4"
        style={{ width: "300px" }}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text..."
      />

      <br /><br />

      <button onClick={convertText}>Convert</button>
      <button onClick={handleExit} style={{ marginLeft: "10px" }}>
        Exit
      </button>

      <div style={{ marginTop: "30px" }}>
        {audioUrl && <audio controls src={audioUrl} />}
      </div>
    </div>
  );
}

export default App;
