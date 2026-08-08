import { useState, useEffect, useRef } from "react";
import { SiJavascript } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import profilePic from "../assets/profile.jpg";
import profileReal from "../assets/profile-real.jpg";
import { FaJava, FaPython, FaEnvelope, FaFacebook, FaInstagram, FaGithub } from "react-icons/fa";

const roles = ["Full Stack Dev", "Game Dev", "Application/Software Dev", "Web Dev", "Machine Learning"];

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const email = "vperezvenedict@gmail.com";
  const [animState, setAnimState] = useState("idle"); // "idle" | "enter" | "leave"
  const leaveTimer = useRef(null);

const handleMouseEnter = () => {
  clearTimeout(leaveTimer.current);
  setAnimState("enter");
};

const handleMouseLeave = () => {
  setAnimState("leave");
  leaveTimer.current = setTimeout(() => setAnimState("idle"), 500);
};

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const currentRole = roles[roleIndex];
    if (charIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setText(currentRole.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 80);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCharIndex(0);
        setText("");
        setRoleIndex((roleIndex + 1) % roles.length);
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, roleIndex]);

  return (
    <section className="hero" id="about">
      <div
  className="hero-photo"
  onMouseEnter={handleMouseEnter}
  onMouseLeave={handleMouseLeave}
>
  <img
    src={profilePic}
    alt="Venedict"
    className={`photo-circle photo-front ${
      animState === "enter" ? "anim-enter" : animState === "leave" ? "anim-leave" : ""
    }`}
  />
  <img
    src={profileReal}
    alt="Venedict"
    className={`photo-circle photo-back ${
      animState === "enter" ? "anim-enter" : animState === "leave" ? "anim-leave" : ""
    }`}
  />
</div>

      <div className="hero-text">
        <h1>yo, the name's venedict</h1>
        <p>
          Computer Science Student | LSPU - Siniloan Campus | Major in Intelligent Systems
        </p>

        <div className="tech-icons">
          <FaJava title="Java" />
          <SiJavascript title="JavaScript" />
          <FaPython title="Python" />
          <TbBrandCSharp title="C#" />
        </div>

        <p className="typing-line">
        <strong>{text}</strong>
          <span className="cursor">|</span>
        </p>

        <div className="hero-buttons">
  <div className="email-btn-wrapper">
    <button className="btn btn-primary" onClick={handleCopyEmail}>
      <FaEnvelope /> {copied ? "Copied!" : "Email"}
    </button>
    <span className="email-tooltip">{email}</span>
  </div>
  <a href="https://facebook.com/player1VERN666" className="btn btn-secondary">
    <FaFacebook /> Facebook
  </a>
  <a href="https://www.instagram.com/zaigj?igsh=bTkwMW5ycmxkbGVv" className="btn btn-secondary">
    <FaInstagram /> Instagram
  </a>
  <a href="https://github.com/vynnsanity" className="btn btn-dark">
    <FaGithub /> GitHub
  </a>
</div>
      </div>
    </section>
  );
}

export default Hero;