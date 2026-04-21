import { useState } from "react";
import Castle from "./components/01_Castle";

export default function App() {
  //  create state variables
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");


  const handleQuestion = (e) => {
    console.log(e);
    setQuestion(e.target.value);
  }

  const handleAnswer = (e) => {
        console.log(e);
        setAnswer(e.target.value);
    }


  return (
    <div className="pb-80 py-10 gap-y-4 flex flex-col justify-center items-center min-h-screen bg-gray-800 text-white">
      <p className="text-purple-300">message for JSD12:
        <span className="text-yellow-300">
          {/* question or waiting for a messeage */}
          {question ? question : "Waiting for a message..."}
        </span>
      </p>
      <textarea
        value={question}
        onChange={handleQuestion}
        placeholder="Type your message here..."
        className="bg-white text-black rounded px-2 py-1 "
      />
      <p className="text-green-300">
        Reply from Secret Room
        <span className="text-yellow-300">
          {answer ? answer : "Waiting for answer peply..."}
        </span>
      </p>
      <Castle banana={question} answer={answer} handleAnswer={handleAnswer} />
    </div>
  );
}
