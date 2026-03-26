import React, { useState } from "react";
import ReactFlow from "reactflow";
import "reactflow/dist/style.css";
import axios from "axios";

function App() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("Result will appear here");

  const nodes = [
    {
      id: "1",
      position: { x: 100, y: 100 },
      data: {
        label: (
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt"
            style={{ width: "200px", height: "80px" }}
          />
        ),
      },
    },
    {
      id: "2",
      position: { x: 400, y: 100 },
      data: {
        label: <div style={{ width: "120px" }}>{result}</div>,
      },
    },
  ];

  const edges = [{ id: "e1-2", source: "1", target: "2" }];

  const runFlow = async () => {
    try {
      const res = await axios.post("https://mern-ai-flow-app-1w94.onrender.com/api/ask-ai", {
        prompt,
      });

      setResult(res.data.answer);
    } catch (err) {
      console.error(err);
      setResult("Error fetching response");
    }
  };

  const saveData = async () => {
    try {
      await axios.post("https://mern-ai-flow-app-1w94.onrender.com/api/save", {
        prompt,
        response: result,
      });

      alert("Saved to DB ");
    } catch (err) {
      console.error(err);
      alert("Save failed ");
    }
  };

  return (
    <div style={{ height: "100vh" }}>
      <button onClick={runFlow}>Run Flow</button>
      <button onClick={saveData}>Save</button>

      <ReactFlow nodes={nodes} edges={edges} />
    </div>
  );
}

export default App;
