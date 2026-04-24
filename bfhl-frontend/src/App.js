import React, { useState } from "react";
import GraphView from "./GraphView";
function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");
    setOutput(null);

    try {
      const parsedData = JSON.parse(input);

      const response = await fetch("https://bfhl-visualizer.onrender.com/bfhl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data: parsedData }),
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const result = await response.json();
      setOutput(result);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ height: "100vh", overflow: "hidden", fontFamily: "Arial" }}>
      {/* NAVBAR */}
      <div
        style={{
          width: "100%",
          backgroundColor: "#2E7D32",
          color: "white",
          padding: "15px 20px",
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <h2 style={{ margin: 0, letterSpacing: "1px" }}>
          BFHL Visualizer
        </h2>

        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          <span style={{ fontSize: "14px", opacity: 0.95 }}>
            🟢 Backend Connected
          </span>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          display: "flex",
          height: "calc(100vh - 62px)",
        }}
      >

        {/* LEFT SIDE */}
        <div
          style={{
            width: "40%",
            padding: "20px",
            borderRight: "2px solid #eee",
            boxSizing: "border-box",
            overflowY: "auto",
          }}
        >
          <h2>Input</h2>

          <textarea
            rows="10"
            style={{ width: "100%", padding: "10px", boxSizing: "border-box" }}
            placeholder='["A->B","A->C"]'
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <br /><br />

          <button
            onClick={handleSubmit}
            style={{
              padding: "10px 20px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Submit
          </button>

          {error && <p style={{ color: "red" }}>{error}</p>}
        </div>

        {/* RIGHT SIDE */}
        <div
          style={{
            width: "60%",
            padding: "20px",
            boxSizing: "border-box",
            overflowY: "auto",
          }}
        >
          <h2>Output</h2>

          {output && output.hierarchies.map((h, index) => (
            <div key={index} style={{ marginBottom: "30px" }}>

              <h3>Root: {h.root}</h3>

              {h.has_cycle ? (
                <p style={{ color: "red" }}>Cycle detected</p>
              ) : (
                <>
                  <GraphView tree={h.tree} />
                  <p><b>Depth:</b> {h.depth}</p>
                </>
              )}

            </div>
          ))}

          {/* SUMMARY */}
          {output && (
            <div
              style={{
                marginTop: "20px",
                padding: "10px",
                background: "#f5f5f5",
                borderRadius: "8px",
              }}
            >
              <h3>Summary</h3>
              <p>Total Trees: {output.summary.total_trees}</p>
              <p>Total Cycles: {output.summary.total_cycles}</p>
              <p>Largest Tree Root: {output.summary.largest_tree_root || "-"}</p>
            </div>
          )}

          {/* RAW JSON */}
          {output && (
            <details style={{ marginTop: "20px" }}>
              <summary style={{ cursor: "pointer", fontWeight: "bold" }}>
                Raw JSON
              </summary>
              <pre
                style={{
                  background: "#eee",
                  padding: "10px",
                  borderRadius: "5px",
                  maxHeight: "220px",
                  boxSizing: "border-box",
                  overflowX: "auto",
                  overflowY: "auto",
                }}
              >
                {JSON.stringify(output, null, 2)}
              </pre>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;