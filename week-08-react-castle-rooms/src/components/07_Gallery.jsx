import Nook from "./08_Nook"


export default function Gallery({banana, answer, handleAnswer}){
    return(
        <div className="flex flex-col justify-center items-center pt-10 bg-blue-900 w-[90%]">
            <h1 >Gallery</h1>
            <Nook banana={banana} answer={answer} handleAnswer={handleAnswer}/>
        </div>
    )
}