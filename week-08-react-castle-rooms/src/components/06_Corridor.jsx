import Gallery from "./07_Gallery"


export default function Corridor({banana, answer, handleAnswer}){
    return(
        <div className="flex flex-col justify-center items-center pt-10 bg-blue-500 w-[90%]">
            <h1 >Corridor</h1>
            <Gallery banana={banana} answer={answer} handleAnswer={handleAnswer} />
        </div>
    )
}