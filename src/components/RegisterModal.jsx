import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import { saveUser } from "../utils/userStorage"; // ✅ ADD

export default function RegisterModal({ setShowRegister, setShowLogin }) {

  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [verified, setVerified] = useState(false);

  const [generatedOtp, setGeneratedOtp] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [country, setCountry] = useState("+91");

  // ✅ UNIQUE ID
  const generateId = () => {
    return "botleague_" + Math.floor(1000 + Math.random() * 9000);
  };

  // SEND OTP
  const sendOtp = () => {
    if (phone.length !== 10) {
      alert("Enter valid phone ❌");
      return;
    }

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);

    console.log("OTP:", newOtp);
    alert("OTP Sent (check console) ✅");
  };

  // VERIFY OTP
  const verifyOtp = () => {
    const finalOtp = otp.join("");

    if (finalOtp.length !== 6) {
      alert("Enter 6 digit OTP ❌");
      return;
    }

    if (finalOtp === generatedOtp) {
      setVerified(true);
      alert("OTP Verified ✅");
    } else {
      alert("Wrong OTP ❌");
    }
  };

  // OTP INPUT
  const handleOtpChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  // BACKSPACE FIX
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index] === "" && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
        document.getElementById(`otp-${index - 1}`).focus();
      }
    }
  };

  // PASSWORD VALIDATION
  const isStrongPassword = (pw) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(pw);

  const passwordsMatch = password === confirmPassword;

  // ✅ REGISTER
  const handleRegister = () => {
    if (!verified) {
      alert("Verify OTP first ❌");
      return;
    }

    if (!isStrongPassword(password)) {
      alert("Weak password ❌");
      return;
    }

    if (!passwordsMatch) {
      alert("Passwords do not match ❌");
      return;
    }

    // ✅ SAVE USER (NO NAME/EMAIL)
    const user = {
      phone,
      password,
      id: generateId(),
    };

    saveUser(user);

    alert("Registered Successfully 🎉");

    setShowRegister(false);
    navigate("/profile");
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-[800px] bg-[#0b1220] rounded-xl flex overflow-hidden shadow-[0_0_40px_#00ff9f] relative"
      >

        {/* CLOSE */}
        <button
          onClick={() => setShowRegister(false)}
          className="absolute top-4 right-6 text-green-400 text-xl z-50"
        >
          ✕
        </button>

        {/* LEFT */}
        <div className="w-1/2 p-8">

          <h2 className="text-xl text-green-400 mb-6 font-bold">
            SIGN UP WARRIOR ⚡
          </h2>

          {/* PHONE */}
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

            <button
              onClick={sendOtp}
              className="bg-green-500 px-4 rounded"
            >
              OTP
            </button>
          </div>

          {/* OTP */}
          <div className="flex gap-2 mb-4 justify-between">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) =>
                  handleOtpChange(e.target.value, index)
                }
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-10 h-10 text-center bg-black border border-green-500 rounded text-white"
              />
            ))}
          </div>

          <button
            onClick={verifyOtp}
            className="w-full py-2 bg-blue-500 rounded mb-4"
          >
            Verify OTP
          </button>

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-2 p-3 bg-black border border-green-500 rounded"
          />

          <p className="text-xs text-gray-400 mb-2">
            Must contain: 8 chars, A-Z, a-z, 0-9, special char
          </p>

          <input
            type="password"
            placeholder="Confirm Password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full mb-3 p-3 bg-black border border-green-500 rounded"
          />

          {!isStrongPassword(password) && password && (
            <p className="text-red-400 text-sm mb-2">
              Weak password ❌
            </p>
          )}

          {passwordsMatch && confirmPassword && (
            <p className="text-green-400 text-sm mb-2">
              Password matched ✅
            </p>
          )}

          <button
            onClick={handleRegister}
            disabled={!verified}
            className={`w-full py-3 rounded mb-4 ${
              verified ? "bg-green-500" : "bg-gray-500"
            }`}
          >
            Register
          </button>

          <p className="text-sm text-gray-400 text-center">
            Already have an account?{" "}
            <span
              onClick={() => {
                setShowRegister(false);
                setShowLogin(true);
              }}
              className="text-green-400 cursor-pointer"
            >
              Login
            </span>
          </p>

        </div>

        {/* RIGHT */}
        <div className="w-1/2 flex items-center justify-center relative">
          <div className="w-60 h-60 rounded-full bg-gradient-to-r from-green-400 via-cyan-500 to-blue-500 blur-2xl opacity-70 animate-pulse absolute z-0"></div>

          <h1 className="absolute text-2xl font-bold text-green-400 z-10">
            BOTLEAGUE
          </h1>
        </div>

      </motion.div>
    </div>
  );
}