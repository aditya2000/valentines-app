import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import './App.css';


function Page1() {
  const navigate = useNavigate();

  return (
    <div className="backgroundStyle" style={{ backgroundImage: 'url(/background.jpg)' }}>
      <img src="/center1.jpg" alt="center" className="centerImageStyle fade-in" />
      <div className="text-card fade-in delay-1">
        <h1>Hello</h1>
        <p style={{ fontSize: "18px" }}>
          Will you go on a date with me this Valentines?
        </p>
      </div>
      <div className="button-row fade-in delay-2">
        <button className="love-button yes heartbeat" onClick={() => navigate("/yes")}>
          Yes ❤️
        </button>
        <button
          className="love-button no"
          onClick={() => navigate("/no")}
        >
          No
        </button>
      </div>
    </div>
  );
}

function Page2() {
  const navigate = useNavigate();
  const speedRef = React.useRef(120);

  const moveNoButton = (e) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
  
    // SHAKE FIRST
    button.classList.add("shake");
    setTimeout(() => button.classList.remove("shake"), 200);
  
    const cursorX = e.clientX || rect.left;
    const cursorY = e.clientY || rect.top;
  
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;
  
    // Direction away from cursor
    let dx = buttonCenterX - cursorX;
    let dy = buttonCenterY - cursorY;
  
    const distance = Math.sqrt(dx * dx + dy * dy) || 1;
    dx /= distance;
    dy /= distance;
  
    // Increase speed every time 😈
    speedRef.current = Math.min(speedRef.current + 20, 260);
  
    let newX = rect.left + dx * speedRef.current;
    let newY = rect.top + dy * speedRef.current;
  
    // Keep inside screen
    const padding = 20;
    const maxX = window.innerWidth - rect.width - padding;
    const maxY = window.innerHeight - rect.height - padding;
  
    newX = Math.min(Math.max(padding, newX), maxX);
    newY = Math.min(Math.max(padding, newY), maxY);
  
    button.style.transform = `translate(
      ${newX - rect.left}px,
      ${newY - rect.top}px
    )`;
  };

  return (
    <div className="backgroundStyle" style={{ backgroundImage: 'url(/background.jpg)' }}>
      <img src="/center2.jpg" alt="center" className="centerImageStyle fade-in" />
      <div className="text-card fade-in">
        <h2>No is not really an option</h2>
      </div>
      <div className="button-row fade-in delay-2">
        <button className="love-button yes heartbeat" onClick={() => navigate("/yes")}>
          Yes ❤️
        </button>
        <button
          className="love-button no no-move"
          onMouseMove={moveNoButton}
          onTouchStart={moveNoButton}
        >
          No
        </button>
      </div>
    </div>
  );
}

function Page3() {
  const navigate = useNavigate();

  return (
    <div className="backgroundStyle" style={{ backgroundImage: 'url(/background.jpg)' }}>
      <div className="img-class">
        <img src="/center3.jpg" alt="center 1" className="centerImageStyle fade-in" />
        <img src="/center4.jpg" alt="center 2" className="centerImageStyle fade-in delay-1" />
      </div>
      <div className="text-card fade-in delay-2">
        <h2>See you on Valentines. Love you &lt;3</h2>
      </div>
      <div className="fade-in delay-2">
        <button
            className="love-button silly"
            onClick={() => navigate("/feedback")}
          >
            Send feedback
        </button>

        <button
            className="love-button silly"
            onClick={() => navigate("/letter")}
          >
            Click here for a love letter
        </button>
      </div>
    </div>
  );
}

function Page4() {
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <div className="backgroundStyle" style={{ backgroundImage: 'url(/background.jpg)' }}>
      {!submitted ? (
        <div className="text-card fade-in">
          <h2>Rate This Experience 💘</h2>

          <p>How did this page make you feel?</p>

          <div className="emoji-row">
            <button onClick={() => setSubmitted(true)}>😍</button>
            <button onClick={() => setSubmitted(true)}>😂</button>
            <button onClick={() => setSubmitted(true)}>🥹</button>
            <button onClick={() => setSubmitted(true)}>😐</button>
          </div>

          <textarea
            placeholder="Any thoughts? Compliments only please 😌"
            className="feedback-input"
          />

          <button className="love-button yes" onClick={() => setSubmitted(true)}>
            Submit 💌
          </button>
        </div>
      ) : (
        <div className="text-card fade-in">
          <h2>Feedback Received ✅</h2>
          <p>
            Thank you for your totally unbiased opinion.
          </p>
          <button
            className="love-button yes heartbeat"
            onClick={() => window.location.href = "/"}
          >
            Back to Love ❤️
          </button>
        </div>
      )}
    </div>
  );
}

function LoveLetterPage() {
  const letters = [
    "I was going to play it cool, but then you smiled and that plan completely fell apart 😌",
  
    "You’re the reason I randomly check my phone and then get disappointed when there’s no notification 🙃",
  
    "I don’t know what you did, but I’m emotionally invested now. Please advise 😂",
  
    "I’d say you live rent-free in my head, but honestly… I invited you 😏",
  
    "I don’t usually get nervous, but here I am, typing this like it’s an exam 📝😬",
  
    "You make me forget what I was about to say, which is impressive because I forget things easily anyway 🤷‍♂️",
  
    "I tried to act normal around you once. Didn’t last long 😌",
  
    "I’m not saying you’re distracting… but I absolutely forgot what I was doing because of you 😅",
  
    "I’d share my snacks with you. That’s basically a love confession 🍿❤️",
  ];
  

  const [letter, setLetter] = React.useState(
    "Click the button to generate a very serious love letter 💌"
  );

  const generateLetter = () => {
    const random = Math.floor(Math.random() * letters.length);
    setLetter(letters[random]);
  };

  return (
    <div className="backgroundStyle" style={{ backgroundImage: 'url(/background.jpg)' }}>
      <div className="text-card fade-in">
        <h2>Love Letter Generator 💖</h2>

        <p className="love-letter">{letter}</p>

        <button
          className="love-button yes heartbeat"
          onClick={generateLetter}
        >
          Generate Love 💌
        </button>
      </div>
    </div>
  );
}


export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Page1 />} />
        <Route path="/no" element={<Page2 />} />
        <Route path="/yes" element={<Page3 />} />
        <Route path="/feedback" element={<Page4 />} />
        <Route path="/letter" element={<LoveLetterPage />} />
      </Routes>
    </Router>
  );
}

