import { useContext } from "react";
import Castle from "./components/01_Castle";
import { MessageContext } from "./context/messageContext";
import SimpleAsyncAwait from "./examples/SimpleAsyncAwait";



export default function App() {


  const { question, answer, pokemon, handleQuestion, handleAnswer } = useContext(MessageContext);

  // ลบ state ท้องถิ่นออก เพราะใช้จาก context แทน
  // เดิมมี const [question, setQuestion] = useState(""); ซึ่งซ้ำกับ context และทำให้เกิด error

  // ลบ handleQuestion และ handleAnswer ท้องถิ่น เพราะใช้จาก context
  // เดิมมีฟังก์ชัน handleQuestion และ handleAnswer แต่ซ้ำกับ context

  // ลบ fetchPokemon และ useEffect เพราะจัดการใน Provider แล้ว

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

      <Castle/>  
      <SimpleAsyncAwait />
    </div>
  );
}
