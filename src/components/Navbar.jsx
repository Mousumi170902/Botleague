export default function Navbar({ setShowLogin, setShowRegister }) {
  return (
    <div className="flex justify-between items-center px-10 py-5 bg-black/80">
      <h1 className="text-2xl font-bold text-green-400">BotLeague</h1>

      <div className="space-x-4">
        <button
          onClick={() => setShowLogin(true)}
          className="px-4 py-2 bg-green-500 text-black rounded"
        >
          Login
        </button>

        <button
          onClick={() => setShowRegister(true)}
          className="px-4 py-2 border border-green-500 text-green-400 rounded"
        >
          Register
        </button>
      </div>
    </div>
  );
}