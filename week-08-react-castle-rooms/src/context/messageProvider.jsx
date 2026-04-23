import { useState, useEffect } from "react";
import { MessageContext } from "./messageContext";
const MessageProvider = ({ children }) => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [pokemon, setPokemon] = useState(null);

  // ฟังก์ชันจัดการ Input
  const handleQuestion = (e) => setQuestion(e.target.value);
  const handleAnswer = (e) => setAnswer(e.target.value);

  // ฟังก์ชันดึงข้อมูลโปเกมอน
  const fetchPokemon = async () => {
    try {
      const randomId = Math.floor(Math.random() * 1010) + 1;
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
      const data = await response.json();
      setPokemon({
        name: data.name,
        image: data.sprites.front_default,
      });
    } catch (error) {
      console.error("Error fetching Pokemon:", error);
    }
  };

  // ตรวจสอบเมื่อพิมพ์ "help me" ในช่อง answer
  useEffect(() => {
    if (answer.toLowerCase() === "help me") {
      fetchPokemon();
    } else if (answer === "") {
      setPokemon(null);
    }
  }, [answer]);

  return (
    <MessageContext.Provider 
      value={{ question, answer, pokemon, handleQuestion, handleAnswer }}
    >
      {children}
    </MessageContext.Provider>
  );
};

export default MessageProvider;