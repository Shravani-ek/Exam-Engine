import React, { useState, useEffect } from "react";
import "./ExamPage.css";

const questions = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correctAnswer: "Paris",
  },
  {
    id: 2,
    question: "Which language runs in a web browser?",
    options: ["Python", "Java", "C++", "JavaScript"],
    correctAnswer: "JavaScript",
  },
  {
    id: 3,
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Coded Style System",
      "Computer Style Sheet",
    ],
    correctAnswer: "Cascading Style Sheets",
  },
  {
    id: 4,
    question: "What year was JavaScript launched?",
    options: ["1996", "1995", "1994", "None"],
    correctAnswer: "1995",
  },
  {
    id: 5,
    question: "Which company developed React?",
    options: ["Google", "Facebook", "Microsoft", "Amazon"],
    correctAnswer: "Facebook",
  },
  {
    id: 6,
    question: "Which tag is used for a hyperlink in HTML?",
    options: ["<a>", "<link>", "<href>", "<hyper>"],
    correctAnswer: "<a>",
  },
  {
    id: 7,
    question: "Which hook is used for state in React?",
    options: ["useRef", "useState", "useEffect", "useContext"],
    correctAnswer: "useState",
  },
  {
    id: 8,
    question: "Which symbol is used for comments in JS?",
    options: ["//", "##", "<!-- -->", "**"],
    correctAnswer: "//",
  },
  {
    id: 9,
    question: "What is JSX?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "JSON XML",
      "None",
    ],
    correctAnswer: "JavaScript XML",
  },
  {
    id: 10,
    question: "Which method converts JSON to object?",
    options: [
      "JSON.stringify()",
      "JSON.parse()",
      "JSON.convert()",
      "JSON.toObject()",
    ],
    correctAnswer: "JSON.parse()",
  },
];

function ExamPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const studentName = localStorage.getItem("studentName");

  /* ---------------- ONLINE / OFFLINE DETECTION ---------------- */

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);

    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);

    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  /* ---------------- AUTO SYNC WHEN BACK ONLINE ---------------- */

  useEffect(() => {
    if (isOnline) {
      const pending = JSON.parse(
        localStorage.getItem("pendingAnswers")
      );

      if (pending && pending.length > 0) {
        console.log("Syncing to server...", pending);

        // Simulated API sync
        setTimeout(() => {
          console.log("Sync successful!");
          localStorage.removeItem("pendingAnswers");
        }, 1000);
      }
    }
  }, [isOnline]);

  /* ---------------- SAFE TIMER ---------------- */

  useEffect(() => {
    if (showResult) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          setShowResult(true);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showResult]);

  /* ---------------- NEXT BUTTON ---------------- */

  const handleNext = () => {
    if (!selectedAnswer) {
      alert("Please select an option!");
      return;
    }

    const currentQ = questions[currentQuestion];

    const answerData = {
      questionId: currentQ.id,
      selectedAnswer,
      correctAnswer: currentQ.correctAnswer,
    };

    // Save offline if no internet
    if (!isOnline) {
      const pending =
        JSON.parse(localStorage.getItem("pendingAnswers")) || [];
      pending.push(answerData);
      localStorage.setItem(
        "pendingAnswers",
        JSON.stringify(pending)
      );
    }

    if (selectedAnswer === currentQ.correctAnswer) {
      setScore((prev) => prev + 1);
    }

    setSelectedAnswer("");

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="exam-container">
      <div className="exam-card">
        <div className="exam-header">
          <h2>Welcome, {studentName}</h2>
          <div className="status">
            {isOnline ? "🟢 Online" : "🔴 Offline"}
          </div>
          <div className="timer">⏳ {timeLeft}s</div>
        </div>

        {showResult ? (
          <div className="result-box">
            <h2>Exam Completed 🎉</h2>
            <h3>
              Your Score: {score} / {questions.length}
            </h3>
            <button onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <>
            <h3>
              Question {currentQuestion + 1} of {questions.length}
            </h3>

            <p className="question-text">
              {questions[currentQuestion].question}
            </p>

            <div className="options">
              {questions[currentQuestion].options.map((option, index) => (
                <div
                  key={index}
                  className={`option ${
                    selectedAnswer === option ? "selected" : ""
                  }`}
                  onClick={() => setSelectedAnswer(option)}
                >
                  {option}
                </div>
              ))}
            </div>

            <button className="next-btn" onClick={handleNext}>
              Next
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default ExamPage;
