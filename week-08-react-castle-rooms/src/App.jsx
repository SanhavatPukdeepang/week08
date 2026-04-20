import Castle from "./components/Castle";
import Tower from "./components/Tower";

export default function App() {
  return (
    <div className="pb-80 py-10 gap-y-4 flex flex-col justify-center items-center min-h-screen bg-gray-800 text-white">
      <p className="text-purple-300">message for JSD12:
        <span className="text-yellow-300">
          {/* question or waiting for a messeage */}
        </span>
      </p>
      <textarea 
      value=""
      onChange=""
      className="bg-white text-black rounded px-2 py-1 placeholder:Type your message here..."
      />
      <p className="text-green-300">
        Reply from Secret Room
        <span className="text-yellow-300">
          {/* answer or waiting for a reply */}
        </span>
      </p>
      <Castle />
      {/* <Tower/> */}
    </div>
  );
}
