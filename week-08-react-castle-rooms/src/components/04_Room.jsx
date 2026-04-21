import Hall from "./05_Hall"


export default function Room({banana, answer, handleAnswer}){
    return(
        <div className="flex flex-col justify-center items-center pt-10 bg-green-500 w-[90%]">
            <h1 >Room</h1>
          <Hall banana={banana} answer={answer} handleAnswer={handleAnswer}/>
        </div>
    )
}