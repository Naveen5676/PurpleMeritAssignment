import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-slate-100 p-6">
      <div className="max-w-md w-full rounded-2xl border border-slate-800 bg-slate-900/70 p-8 text-center shadow-xl">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          React + Vite + Tailwind CSS
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          Edit <code className="rounded bg-slate-800 px-1.5 py-0.5 text-sky-400">src/App.jsx</code> and save to test HMR.
        </p>
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="mt-6 rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-sky-400 cursor-pointer"
        >
          Count is {count}
        </button>
      </div>
    </main>
  )
}

export default App
