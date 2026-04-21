import Chamber from "./03_Chamber"

export default function Tower({ banana, answer, handleAnswer }) {
    return (
        <div className="flex flex-col justify-center items-center pt-10 bg-orange-500 w-[90%]">
            <h1 >Tower</h1>
            <Chamber banana={banana} answer={answer} handleAnswer={handleAnswer} />
        </div>
    )
}