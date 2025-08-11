// GTRAcademyChatbot.jsx
import React, { useState } from "react";
import { BsChatDots } from "react-icons/bs";

const GTRAcademyChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState("welcome");
  const [history, setHistory] = useState([]);
  const [userData, setUserData] = useState({ name: "", email: "" });
  const [selectedCourse, setSelectedCourse] = useState("");

  const toggleChat = () => setIsOpen(!isOpen);
  const goToStep = (newStep) => {
    setHistory((prev) => [...prev, step]);
    setStep(newStep);
  };
  const goBack = () => {
    const prev = [...history];
    const last = prev.pop();
    setStep(last || "welcome");
    setHistory(prev);
  };
  const handleInput = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };
  const handleCourseSelect = (course) => {
    setSelectedCourse(course);
    goToStep("courseDetails");
  };

  const courseList = [
    "SAP FICO",
    "SAP MM S/4 HANA",
    "SAP ARIBA",
    "SAP SD S/4HANA",
    "SAP ABAP S/4 HANA",
    "SAP BTP",
    "SAP CPI",
    "VLSI",
    "Data Science AI",
    "Data Analyst",
    "Power BI",
    "Advanced Excel",
  ];

  const courseInfo = {
    "SAP ABAP S/4 HANA": `🎉 Great Choice! Here’s what you’ll get:\n\n• Learn LIVE from Industry Masters\n• Real Projects & Case Studies\n• Resume prep & Mock Interviews\n\nPlacement: Recruiters see your profile at 50% course completion.\n\n✅ Book a Free Counselling? [Yes | No]`,
  };

  const inputClass =
    "border border-transparent bg-white/20 backdrop-blur-md text-white p-2 rounded-lg w-full mb-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all";
  const btnClass =
    "bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 text-start rounded-lg text-sm hover:from-blue-500 hover:to-cyan-500 transition duration-300 shadow-md";

  const backButton = (
    <button
      onClick={goBack}
      className="text-xs text-gray-300 hover:text-cyan-400 underline"
    >
      ⬅️ Previous
    </button>
  );

  const renderStep = () => {
    switch (step) {
      case "welcome":
        return (
          <div className="space-y-2 animate-fadeIn">
            <p className="text-white">
              👋 Welcome to{" "}
              <span className="font-semibold text-cyan-300">GTR Academy</span>
            </p>
            <p className="text-gray-300">
              👉 Share your Name & Email to start:
            </p>
            <input
              name="name"
              placeholder="Your Name"
              value={userData.name}
              onChange={handleInput}
              className={inputClass}
            />
            <input
              name="email"
              placeholder="Your Email"
              value={userData.email}
              onChange={handleInput}
              className={inputClass}
            />
            <button
              onClick={() => goToStep("mainOptions")}
              className={btnClass}
            >
              Submit
            </button>
          </div>
        );

      case "mainOptions":
        return (
          <div className="space-y-2">
            <p className="text-white">
              💡 What would you like to explore today?
            </p>
            <div className="flex flex-col gap-4 text-start">
              <button
                onClick={() => goToStep("exploreCourses")}
                className={btnClass}
              >
                📚 Explore Available Courses
              </button>
              <a
                href="https://wa.link/r5hpop"
                target="_blank"
                className={btnClass}
              >
                🤝 I Want Support
              </a>
              <button
                onClick={() => goToStep("placementInfo")}
                className={btnClass}
              >
                🎓 Know About Placement Ecosystem Portal
              </button>
              <a
                href="https://outlook.office365.com/book/CouncellerConnect@rootbix.com/?ismsaljsauthenabled=true"
                target="_blank"
                className={btnClass}
              >
                🗣 Live Connect with Counsellor
              </a>
              <a
                href="https://forms.gle/VuqEqyjKhvSdHQkf6"
                target="_blank"
                className={btnClass}
              >
                🏢 Want to Hire Candidates
              </a>

            
              
            </div>
            {backButton}
          </div>
        );

      case "exploreCourses":
        return (
          <div className="animate-fadeIn">
            <p className="text-white mb-2">✅ Select a course:</p>
            <div className="grid grid-cols-1 gap-2">
              {courseList.map((c, i) => (
                <button
                  key={i}
                  onClick={() => handleCourseSelect(c)}
                  className={btnClass}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="mt-2">{backButton}</div>
          </div>
        );

      case "courseDetails":
        return (
          <div className="space-y-3 animate-fadeIn">
            <p className="text-sm text-gray-200 whitespace-pre-wrap">
              {courseInfo[selectedCourse] ||
                `Details coming soon for ${selectedCourse}`}
            </p>
            <div className="flex gap-2">
              <a
                href="https://outlook.office365.com/book/CouncellerConnect@rootbix.com"
                target="_blank"
                className={btnClass}
              >
                ✅ Yes
              </a>
              <button
                onClick={() => goToStep("exploreCourses")}
                className={btnClass}
              >
                ❌ No
              </button>
            </div>
            {backButton}
          </div>
        );

      case "placementInfo":
        return (
          <div className="space-y-2 text-gray-200 animate-fadeIn">
            <p className="font-medium">🌟 Exclusive Placement Support</p>
            <p className="text-sm">
              HRs see your profile after 50% course completion. 200+ recruiters
              ready to hire!
            </p>
            {backButton}
          </div>
        );

      default:
        return <p className="text-gray-300">Let’s start!</p>;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="w-80 bg-gradient-to-br from-gray-900/80 to-gray-800/90 backdrop-blur-xl rounded-2xl shadow-[0_0_20px_rgba(0,255,255,0.4)] p-4 border border-cyan-500/20 transition-all duration-300 animate-slideUp">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-lg text-cyan-300">💬 GTR Academy</h3>
            <button
              onClick={toggleChat}
              className="text-gray-400 hover:text-red-400"
            >
              ✖
            </button>
          </div>
          <div className="text-sm space-y-4 max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-cyan-500/40 scrollbar-track-transparent">
            {renderStep()}
          </div>
        </div>
      )}

      {!isOpen && (
        <button
          onClick={toggleChat}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
        >
          <BsChatDots size={24} />
        </button>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slideUp { animation: slideUp 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default GTRAcademyChatbot;
