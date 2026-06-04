import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-3xl border border-zinc-700/50 bg-zinc-900/60 backdrop-blur-xl p-8 shadow-2xl">
        <h1 className="text-center text-4xl font-bold text-white mb-8">
          Counter App
        </h1>

        <div className="flex justify-center mb-8">
          <div className="h-40 w-40 rounded-full bg-zinc-800 border-4 border-violet-500 flex items-center justify-center shadow-lg">
            <span className="text-6xl font-bold text-white">{count}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button
            className="rounded-xl bg-emerald-500 py-3 font-semibold text-white transition hover:scale-105 hover:bg-emerald-600"
            onClick={() => setCount(count + 1)}
          >
            +1
          </button>

          <button
            className="rounded-xl bg-red-500 py-3 font-semibold text-white transition hover:scale-105 hover:bg-red-600"
            onClick={() => setCount(count - 1)}
          >
            -1
          </button>

          <button
            className="rounded-xl bg-violet-500 py-3 font-semibold text-white transition hover:scale-105 hover:bg-violet-600"
            onClick={() => setCount(count + 5)}
          >
            +5
          </button>
        </div>

        <button
          className="mt-4 w-full rounded-xl bg-zinc-800 py-3 font-semibold text-zinc-300 transition hover:bg-zinc-700"
          onClick={() => setCount(0)}
        >
          Reset Counter
        </button>
      </div>
    </div>
  );
};

export default App;
