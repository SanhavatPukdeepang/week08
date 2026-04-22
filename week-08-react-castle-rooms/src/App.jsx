import { useState, useEffect } from "react";
import Castle from "./components/01_Castle";
import SimpleAsyncAwait from "./examples/SimpleAsyncAwait";


export default function App() {
  // สร้างตัวแปร state
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [pokemon, setPokemon] = useState(null); // เก็บข้อมูลโปเกมอน


  const handleQuestion = (e) => {
    console.log(e);
    setQuestion(e.target.value);
  }

  const handleAnswer = (e) => {
    console.log(e);
    setAnswer(e.target.value);
  }

  // ฟังก์ชันสำหรับดึงข้อมูลโปเกมอนแบบสุ่ม
  const fetchPokemon = async () => {
    try {
      const randomId = Math.floor(Math.random() * 1010) + 1; // สุ่ม ID โปเกมอน
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
      const data = await response.json();
      setPokemon({
        name: data.name,
        image: data.sprites.front_default
      });
    } catch (error) {
      console.error("Error fetching Pokemon:", error);
    }
  };

  // ใช้ useEffect เพื่อตรวจสอบเมื่อข้อความเป็น "help me" แล้วดึงโปเกมอน
  useEffect(() => {
    if (answer === "help me") {
      fetchPokemon();
    } else {
      setPokemon(null); // รีเซ็ตถ้าไม่ใช่ "help me"
    }
  }, [answer]);


  return (
    <div className="pb-80 py-10 gap-y-4 flex flex-col justify-center items-center min-h-screen bg-gray-800 text-white">
      {/* แสดงข้อความสำหรับ JSD12 */}
      <p className="text-purple-300">message for JSD12:
        <span className="text-yellow-300">
          {/* แสดงคำถามหรือรอข้อความ */}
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

      {/* แสดงภาพและชื่อโปเกมอนถ้ามี */}
      {/* {pokemon && (
        <div className="mt-4">
          <img src={pokemon.image} alt={pokemon.name} className="w-32 h-32" />
          <p className="text-center text-lg font-bold">{pokemon.name}</p>
        </div>
      )} */}

      {pokemon ? (
        // ถ้ามีข้อมูล (True) ให้ทำส่วนนี้
        <div className="mt-4">
          <img src={pokemon.image} alt={pokemon.name} className="w-32 h-32" />
          <p className="text-center text-lg font-bold">{pokemon.name}</p>
        </div>
      ) : (
        // ถ้าไม่มีข้อมูล (False) ให้ทำส่วนนี้
        <p className="text-gray-500">พิมพ์ "help me" เพื่อเรียกโปเกมอน</p>
      )}

      <Castle banana={question} answer={answer} handleAnswer={handleAnswer} />
      <SimpleAsyncAwait />
    </div>
  );
}
