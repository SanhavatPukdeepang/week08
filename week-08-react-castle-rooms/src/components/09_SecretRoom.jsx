// import { useState } from "react"

import { useContext } from "react"
import { MessageContext } from "../context/messageContext"

export default function SecretRoom() {  

const { question, answer, handleAnswer } = useContext(MessageContext)  

    return (
        <div className="flex flex-col justify-center items-center pt-10 bg-black w-[90%]">
            <h1 >SecretRoom</h1>
            {question ? question : "Waiting for a message..."}  

            <p>message from outside:  
                <span className="text-yellow-300">
                    {question ? question : "Waiting for a message..."} 
                </span>
            </p>

            <textarea value={answer}
                onChange={handleAnswer}
                placeholder="Type your message here..."
                className="bg-white text-black rounded px-2 py-1 " />
            <p className="text-green-300">
                Reply to to the outside:
                <span className="text-yellow-300">{answer ? answer : "Waiting for a reply..."}</span>
            </p>

        </div>
    )
}