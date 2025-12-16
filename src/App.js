// import React, { useState } from "react";
// import { fetchIntroAndQuestions, sendAnswer } from "./api";
// import VideoRecorder from "./VideoRecorder";

// function App() {
//   const [roleTitle, setRoleTitle] = useState("");
//   const [roleDesc, setRoleDesc] = useState("");
//   const [questions, setQuestions] = useState([]);
//   const [intro, setIntro] = useState("");
//   const [currentQ, setCurrentQ] = useState(0);
//   const [results, setResults] = useState(null);

//   const startInterview = async () => {
//     const data = await fetchIntroAndQuestions(roleTitle, roleDesc);
//     setIntro(data.intro);
//     setQuestions(data.questions);
//     setCurrentQ(0);
//   };

//   const handleStop = async (blob) => {
//     const res = await sendAnswer(blob);
//     setResults(res);
//   };

//   return (
//     <div>
//       <h1>AI Interview Bot</h1>
//       {!intro && (
//         <>
//           <input placeholder="Role Title" value={roleTitle} onChange={e => setRoleTitle(e.target.value)} />
//           <textarea placeholder="Role Description" value={roleDesc} onChange={e => setRoleDesc(e.target.value)} />
//           <button onClick={startInterview}>Start Interview</button>
//         </>
//       )}

//       {intro && !results && (
//         <>
//           <p>{intro}</p>
//           {questions[currentQ] && (
//             <div>
//               <h3>{questions[currentQ].text}</h3>
//               <VideoRecorder onStop={handleStop} />
//             </div>
//           )}
//         </>
//       )}

//       {results && (
//         <div>
//           <h2>Analysis</h2>
//           <p><strong>Transcript:</strong> {results.transcript}</p>
//           <p><strong>Summary:</strong> {results.summary}</p>
//           <pre>{JSON.stringify(results.score, null, 2)}</pre>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;





import React, { useState } from "react";
import { fetchIntroAndQuestions, sendAnswer } from "./api";
import VideoRecorder from "./VideoRecorder";
import "./App.css"; // Import the CSS file

function App() {
  const [roleTitle, setRoleTitle] = useState("");
  const [roleDesc, setRoleDesc] = useState("");
  const [questions, setQuestions] = useState([]);
  const [intro, setIntro] = useState("");
  const [currentQ, setCurrentQ] = useState(0);
  const [results, setResults] = useState(null);

  const startInterview = async () => {
    const data = await fetchIntroAndQuestions(roleTitle, roleDesc);
    setIntro(data.intro);
    setQuestions(data.questions);
    setCurrentQ(0);
  };

  const handleStop = async (blob) => {
    try {
      const res = await sendAnswer(blob);
      setResults(res);
    } catch (err) {
      console.error("Error sending answer:", err);
      alert("Failed to process your answer. Please try again.");
    }
  };
  

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">AI Interview Bot</h1>

        {/* Step 1: Role input */}
        {!intro && (
          <div className="form-section">
            <input
              className="input"
              placeholder="Role Title"
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
            />
            <textarea
              className="textarea"
              placeholder="Role Description"
              value={roleDesc}
              rows={4}
              onChange={(e) => setRoleDesc(e.target.value)}
            />
            <button onClick={startInterview} className="button">
              Start Interview
            </button>
          </div>
        )}

        {/* Step 2: Ask questions */}
        {intro && !results && (
          <div className="question-section">
            <p className="intro-text">{intro}</p>
            {questions[currentQ] && (
              <div>
                <h3 className="question">{questions[currentQ].text}</h3>
                <VideoRecorder onStop={handleStop} />
              </div>
            )}
          </div>
        )}

        {/* Step 3: Show results */}
        {results && (
          <div className="results-section">
            <h2 className="results-title">Analysis</h2>
            <div className="results-box">
              <p>
                <strong>Transcript:</strong> {results.transcript}
              </p>
              <p>
                <strong>Summary:</strong> {results.summary}
              </p>
              <div>
                <strong>Score:</strong>
                <pre>{JSON.stringify(results.score, null, 2)}</pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
