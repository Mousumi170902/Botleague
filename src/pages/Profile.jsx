import { useState, useEffect } from "react";
import { getUser, saveUser } from "../utils/userStorage";
import { useNavigate } from "react-router-dom"; // ✅ added

export default function Profile() {
  const [user, setUser] = useState({});
  const [edit, setEdit] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [copied, setCopied] = useState(false);

  // ✅ ADD
  const [lookingForTeam, setLookingForTeam] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");

  const navigate = useNavigate(); // ✅ added

  const generateId = () => {
    return "botleague_" + Math.floor(1000 + Math.random() * 9000);
  };

  useEffect(() => {
    let savedUser = getUser() || {};

    if (!savedUser.id) savedUser.id = generateId();
    if (!savedUser.invitations) savedUser.invitations = 0;

    // ✅ ADD
    if (savedUser.lookingForTeam === undefined) savedUser.lookingForTeam = false;
    if (savedUser.emailVerified === undefined) savedUser.emailVerified = false;

    setLookingForTeam(savedUser.lookingForTeam);
    setEmailVerified(savedUser.emailVerified);

    saveUser(savedUser);
    setUser(savedUser);
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    saveUser({ ...user, lookingForTeam, emailVerified });
    setEdit(false);
    alert("Profile Updated ✅");
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      const updated = { ...user, avatar: reader.result };
      setUser(updated);
      saveUser(updated);
    };

    if (file) reader.readAsDataURL(file);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(user.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // ✅ ADD
  const toggleTeam = () => {
    const updated = { ...user, lookingForTeam: !lookingForTeam };
    setLookingForTeam(!lookingForTeam);
    setUser(updated);
    saveUser(updated);
  };

  const sendOtp = () => {
    if (!user.email) return alert("Enter email first");

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setOtpSent(true);

    alert("OTP (demo): " + newOtp);
  };

  const verifyOtp = () => {
    if (otp === generatedOtp) {
      const updated = { ...user, emailVerified: true };
      setEmailVerified(true);
      setUser(updated);
      saveUser(updated);
      alert("Email Verified ✅");
    } else {
      alert("Invalid OTP ❌");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HEADER */}
      <div className="p-10 border-b border-gray-800 flex justify-between items-center">

        <div className="flex items-center gap-6">

          <div className="flex flex-col items-center gap-3">
            <img
              src={
                user.avatar ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              className="w-24 h-24 rounded-full object-cover border border-gray-700 hover:shadow-[0_0_15px_rgba(0,255,150,0.3)] transition"
            />

            {edit && (
              <input
                type="file"
                onChange={handleImage}
                className="
                  text-xs text-gray-400 cursor-pointer
                  file:bg-green-500 file:text-black file:px-3 file:py-1 file:rounded
                  file:border-none
                  hover:file:bg-green-400 transition
                "
              />
            )}
          </div>

          <div>
            <h1 className="text-xl text-green-400">
              {user.firstName || "Complete Your Profile"}
            </h1>

            <p className="text-gray-400 text-sm">
              Status:{" "}
              <span className={emailVerified ? "text-green-400" : "text-red-400"}>
                {emailVerified ? "Verified" : "Unverified"}
              </span>
            </p>

            <div className="flex items-center gap-2 text-gray-400 text-sm relative group">
              <span>ID: {user.id}</span>

              <button
                onClick={handleCopy}
                className="hover:scale-110 transition"
              >
                {copied ? (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
) : (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-400 hover:text-white transition" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)}
              </button>

             <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 text-xs bg-gray-800 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
  Copy ID
</span>
            </div>

            <p className="text-gray-400 text-sm">
              Invitations: {user.invitations}
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
       <div className="flex items-center mr-3 gap-3">

  <span className="text-xs text-gray-400 mr-2">
    Looking for Team
  </span>

  <div
    onClick={toggleTeam}
    className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer ${
      lookingForTeam ? "bg-green-500" : "bg-gray-600"
    }`}
  >
    <div
      className={`bg-white w-4 h-4 rounded-full transform transition ${
        lookingForTeam ? "translate-x-6" : ""
      }`}
    />
  </div>



          <button
            onClick={() => setEdit(!edit)}
            className="border px-4 py-2 rounded hover:bg-gray-800 hover:shadow-[0_0_10px_rgba(0,255,150,0.2)] transition"
          >
            {edit ? "Cancel" : "Edit Profile"}
          </button>

          <button
            onClick={handleLogout}
            className="border px-4 py-2 rounded hover:bg-red-500 ml-3"
          >
            Logout
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="p-10 grid grid-cols-3 gap-6">
        {[
          { label: "Invitations", value: user.invitations },
          { label: "Discord", value: user.discord || "N/A" },
          { label: "Region", value: user.region || "N/A" }
        ].map((item, i) => (
          <div
            key={i}
            className="bg-[#0f172a] p-4 rounded border border-gray-800 hover:shadow-[0_0_10px_rgba(0,255,150,0.2)] transition"
          >
            <p className="text-gray-400 text-sm">{item.label}</p>
            <h2>{item.value}</h2>
          </div>
        ))}
      </div>

      {/* TABS */}
      <div className="px-10 flex gap-6 border-b border-gray-800">
        <button
          onClick={() => setActiveTab("profile")}
          className={`pb-2 ${
            activeTab === "profile"
              ? "text-green-400 border-b-2 border-green-400"
              : "text-gray-400"
          }`}
        >
          MY PROFILE
        </button>

        <button
          onClick={() => setActiveTab("games")}
          className={`pb-2 ${
            activeTab === "games"
              ? "text-green-400 border-b-2 border-green-400"
              : "text-gray-400"
          }`}
        >
          MY GAME IDS
        </button>
      </div>

      {/* PROFILE */}
      {activeTab === "profile" && (
        <div className="p-10 max-w-6xl mx-auto">

          <h2 className="text-green-400 mb-8">USER DETAILS</h2>

          {/* EMAIL VERIFY UI */}
          {edit && !emailVerified && (
            <div className="mb-4">
              <button onClick={sendOtp} className="text-blue-400 text-sm">
                Verify Email
              </button>

              {otpSent && (
                <div className="flex gap-2 mt-2">
                  <input
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter OTP"
                    className="bg-black border px-2 py-1 text-sm"
                  />
                  <button onClick={verifyOtp} className="text-green-400 text-sm">
                    Submit
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-8">

            {[
              { name: "firstName", label: "First Name", placeholder: "John" },
              { name: "lastName", label: "Last Name", placeholder: "Doe" },
              { name: "email", label: "Email", placeholder: "example@gmail.com" },
              { name: "discord", label: "Discord", placeholder: "username#1234" },
              { name: "dob", label: "Date of Birth", placeholder: "DD/MM/YYYY" },
              { name: "region", label: "Region", placeholder: "India" },
              { name: "address", label: "Address", placeholder: "Flat 101, MG Road, Pune, Maharashtra - 411001" }
            ].map((field, i) => (
              <div
                key={i}
                className="bg-[#0f172a] border border-gray-800 p-4 rounded hover:border-green-400 transition"
              >
                <p className="text-xs text-gray-400 mb-2">
                  {field.label}
                </p>

                {edit ? (
                  <input
                    name={field.name}
                    value={user[field.name] || ""}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className="w-full bg-transparent outline-none text-white placeholder-gray-500 border-b border-gray-700 focus:border-green-400 focus:shadow-[0_0_5px_rgba(0,255,150,0.5)] transition"
                  />
                ) : (
                  <p className="text-gray-300">
                    {user[field.name] || "N/A"}
                  </p>
                )}
              </div>
            ))}

            <div className="bg-[#0f172a] border border-gray-800 p-4 rounded">
              <p className="text-xs text-gray-400 mb-2">Phone</p>
              <p className="text-gray-500">
                {user.phone || "N/A"}
              </p>
            </div>

          </div>

          {edit && (
            <button
              onClick={handleSave}
              className="mt-10 mx-auto block w-[250px] bg-green-500 hover:bg-green-400 py-3 rounded-lg text-black font-semibold hover:shadow-[0_0_15px_rgba(0,255,150,0.4)] transition"
            >
              Save Changes
            </button>
          )}
        </div>
      )}

      {activeTab === "games" && (
        <div className="p-10 text-center text-gray-400">
          🎮 Game IDs coming soon...
        </div>
      )}

    </div>
  );
}