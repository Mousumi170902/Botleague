import { useState } from "react";
import { motion } from "framer-motion";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";

import { getUser } from "../utils/userStorage";
import { useNavigate } from "react-router-dom";

export default function LoginModal({ setShowLogin, setShowRegister }) {

  const navigate = useNavigate();

  const [mode, setMode] = useState("phone");

  const [country, setCountry] = useState("+91");
  const [phone, setPhone] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showForgot, setShowForgot] = useState(false);

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // LOGIN
  const handleLogin = () => {
    if (mode === "phone") {
      if (!phone || !password) return alert("Fill all fields ❗");
      if (phone.length !== 10) return alert("Invalid phone ❌");
    }

    if (mode === "email") {
      if (!email || !password) return alert("Fill all fields ❗");
      if (!email.includes("@")) return alert("Invalid email ❌");
    }

    const savedUser = getUser();

    // ✅ ONLY FIX (IMPORTANT)
    if (
      !savedUser ||
      (!savedUser.phone && !savedUser.email && !savedUser.password)
    ) {
      return alert("Don't have records, please register");
    }

    if (
      (mode === "phone" &&
        phone === savedUser.phone &&
        password === savedUser.password) ||
      (mode === "email" &&
        email === savedUser.email &&
        password === savedUser.password)
    ) {
      alert("Login Successfull");
      setShowLogin(false);
      navigate("/profile");
    } else {
      alert("Record not found ❌ Kindly Register");
    }
  };

  // GOOGLE
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      alert(`Welcome ${result.user.displayName}`);
      setShowLogin(false);
      navigate("/profile");
    } catch (err) {
      alert(err.code);
    }
  };

  // OTP AUTO MOVE
  const handleOtpChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  // BACKSPACE FIX
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  // OTP SEND
  const sendOtp = () => {
    if (phone.length !== 10) return alert("Invalid phone ❌");
    alert("OTP Sent ✅");
  };

  // VERIFY OTP
  const verifyOtp = () => {
    const finalOtp = otp.join("");
    if (finalOtp.length !== 6) return alert("Enter 6 digit OTP ❌");
    alert("OTP Verified ✅");
  };

  // SAVE PASSWORD
  const handleSavePassword = () => {
    if (!newPassword || !confirmPassword)
      return alert("Fill all fields ❗");

    if (newPassword !== confirmPassword)
      return alert("Passwords not match ❌");

    alert("Password Updated ✅");

    setShowForgot(false);
    setOtp(["", "", "", "", "", ""]);
    setNewPassword("");
    setConfirmPassword("");
  };

  const passwordsMatch = newPassword === confirmPassword;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-[800px] bg-[#0b1220] rounded-xl flex overflow-hidden shadow-[0_0_40px_#00ff9f] relative"
      >

        <button
          onClick={() => setShowLogin(false)}
          className="absolute top-4 right-6 text-green-400 text-xl z-50 cursor-pointer"
        >
          ✕
        </button>

        <div className="w-1/2 p-8">
          <h2 className="text-xl text-green-400 mb-6 font-bold">
            {showForgot ? "RESET PASSWORD ⚡" : "WELCOME BACK WARRIOR ⚡"}
          </h2>

          {!showForgot ? (
            <>
              <div className="flex mb-4 bg-black rounded">
                <button
                  onClick={() => setMode("phone")}
                  className={`flex-1 py-2 ${
                    mode === "phone" ? "bg-green-400 text-black" : ""
                  }`}
                >
                  Phone
                </button>

                <button
                  onClick={() => setMode("email")}
                  className={`flex-1 py-2 ${
                    mode === "email" ? "bg-green-400 text-black" : ""
                  }`}
                >
                  Email
                </button>
              </div>

              {mode === "phone" && (
                <div className="flex gap-2 mb-4">
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="bg-black border border-green-500 text-green-400 px-3 rounded"
                  >
                    <option value="+91">IN +91</option>
                    <option value="+1">US +1</option>
                    <option value="+44">UK +44</option>
                  </select>

                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 p-3 bg-black border border-green-500 rounded"
                  />
                </div>
              )}

              {mode === "email" && (
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full mb-4 p-3 bg-black border border-green-500 rounded"
                />
              )}

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mb-2 p-3 bg-black border border-green-500 rounded"
              />

              <p
                onClick={() => setShowForgot(true)}
                className="text-sm text-green-400 cursor-pointer mb-3"
              >
                Forgot Password?
              </p>

              <button
                onClick={handleLogin}
                className="w-full py-3 bg-red-500 rounded mb-4"
              >
                Login
              </button>

              <button
                onClick={handleGoogleLogin}
                className="w-full py-3 bg-white text-black rounded flex items-center justify-center gap-2 mb-4"
              >
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  className="w-5"
                />
                Continue with Google
              </button>

              <p className="text-sm text-gray-400 text-center">
                Don’t have an account?{" "}
                <span
                  onClick={() => {
                    setShowLogin(false);
                    setShowRegister(true);
                  }}
                  className="text-green-400 cursor-pointer"
                >
                  Register
                </span>
              </p>
            </>
          ) : (
            <>
              <div className="flex gap-2 mb-3">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 p-3 bg-black border border-green-500 rounded"
                />
                <button onClick={sendOtp} className="bg-green-500 px-4 rounded">
                  OTP
                </button>
              </div>

              <div className="flex gap-2 mb-3">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    className="w-10 h-10 text-center bg-black border border-green-500 rounded"
                  />
                ))}
              </div>

              <button
                onClick={verifyOtp}
                className="w-full py-2 bg-blue-500 rounded mb-3"
              >
                Verify OTP
              </button>

              <input
                type="password"
                placeholder="New Password"
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full mb-2 p-3 bg-black border border-green-500 rounded"
              />

              <input
                type="password"
                placeholder="Confirm Password"
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full mb-2 p-3 bg-black border border-green-500 rounded"
              />

              {passwordsMatch && confirmPassword && (
                <p className="text-green-400 text-sm">
                  Password matched ✅
                </p>
              )}

              <button
                onClick={handleSavePassword}
                className="w-full py-3 bg-green-500 rounded mb-3"
              >
                Save Password
              </button>

              <p
                onClick={() => setShowForgot(false)}
                className="text-sm text-green-400 cursor-pointer"
              >
                Back to Login
              </p>
            </>
          )}
        </div>

        <div className="w-1/2 flex items-center justify-center relative">
          <div className="w-60 h-60 rounded-full bg-gradient-to-r from-green-400 via-cyan-500 to-blue-500 blur-2xl opacity-70 animate-pulse absolute pointer-events-none"></div>
          <h1 className="absolute text-2xl font-bold text-green-400">
            BOTLEAGUE
          </h1>
        </div>
      </motion.div>
    </div>
  );
}