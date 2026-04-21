import Room from "./04_Room"

export default function Chamber({banana, answer, handleAnswer}){
    return(
        <div className="flex flex-col justify-center items-center pt-10 bg-yellow-400 w-[90%]">
            <h1 >Chamber</h1>
          <Room banana={banana} answer={answer} handleAnswer={handleAnswer}/>
        </div>
    )
}