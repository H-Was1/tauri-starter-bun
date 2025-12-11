import { useState } from "react";
import reactLogo from "../assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import { Button } from "@/components/ui/button";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    setGreetMsg(await invoke("greet", { name }));
  }

  return (
    <main className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-800 text-white p-4 space-y-8">
      <h1 className="text-5xl font-extrabold text-teal-300 drop-shadow-lg">
        Welcome to Tauri + React
      </h1>

      <div className="flex flex-wrap justify-center items-center gap-8">
        <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
          <img
            src="/vite.svg"
            className="w-28 h-28 transition-transform duration-300 hover:scale-110"
            alt="Vite logo"
          />
        </a>
        <a href="https://tauri.app" target="_blank" rel="noopener noreferrer">
          <img
            src="/tauri.svg"
            className="w-28 h-28 transition-transform duration-300 hover:scale-110"
            alt="Tauri logo"
          />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
          <img
            src={reactLogo}
            className="w-28 h-28 transition-transform duration-300 hover:scale-110"
            alt="React logo"
          />
        </a>
      </div>
      <p className="text-lg text-gray-300 text-center max-w-xl">
        Click on the Tauri, Vite, and React logos to learn more.
      </p>

      <form
        className="flex flex-col md:flex-row items-center gap-4 bg-white/10 p-6 rounded-xl shadow-lg backdrop-blur-sm"
        onSubmit={(e) => {
          e.preventDefault();
          greet();
        }}
      >
        <input
          id="greet-input"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Enter a name..."
          className="px-5 py-3 border border-indigo-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-800 placeholder-gray-400 w-full md:w-64 transition-all duration-200"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg shadow-md transition-colors duration-200 w-full md:w-auto"
        >
          Greet
        </button>
      </form>
      <p className="text-amber-500 text-2xl font-medium text-center mt-4 tracking-wide">
        {greetMsg}
      </p>
    </main>
  );
}

export default App;
