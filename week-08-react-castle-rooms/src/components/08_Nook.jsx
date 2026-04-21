import SecretRoom from "./09_SecretRoom"


export default function Nook({banana, answer, handleAnswer}){
    return(
        <div className="flex flex-col justify-center items-center pt-10 bg-violet-500 w-[90%]">
            <h1 >Nook</h1>
            <SecretRoom banana={banana} answer={answer} handleAnswer={handleAnswer}/>
        </div>
    )
}