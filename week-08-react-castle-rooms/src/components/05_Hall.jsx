import Corridor from "./06_Corridor"


export default function Hall({banana, answer, handleAnswer}) {
    return (
        <div className="flex flex-col justify-center items-center pt-10 bg-green-700 w-[90%]">
            <h1 >Hall</h1>
            <Corridor banana={banana} answer={answer} handleAnswer={handleAnswer} />
        </div>
    )
}