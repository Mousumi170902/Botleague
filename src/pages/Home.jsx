import { useState } from "react";
import Navbar from "../components/Navbar";
import LoginModal from "../components/LoginModal";
import RegisterModal from "../components/RegisterModal";

export default function Home() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar
        setShowLogin={setShowLogin}
        setShowRegister={setShowRegister}
      />

      <div className="flex flex-col items-center justify-center h-[80vh]">
        <h1 className="text-5xl font-bold text-green-400">
          THE ROBOT BATTLE ARENA
        </h1>
        <p className="mt-4 text-gray-400">
          Build. Battle. Dominate.
        </p>
      </div>

      {showLogin && (
        <LoginModal
          setShowLogin={setShowLogin}
          setShowRegister={setShowRegister}
        />
      )}

      {showRegister && (
        <RegisterModal
          setShowRegister={setShowRegister}
          setShowLogin={setShowLogin}
        />
      )}
    </div>
  );
}