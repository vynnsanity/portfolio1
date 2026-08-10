import javaIcon from "../assets/icons/java.png";
import reactIcon from "../assets/icons/react.png";
import pythonIcon from "../assets/icons/python.png";
import csharpIcon from "../assets/icons/csharp.png";
import kotlinIcon from "../assets/icons/kotlin.png";
import vscodeIcon from "../assets/icons/vscode.png";
import visualstudioIcon from "../assets/icons/visualstudio.png";
import androidstudioIcon from "../assets/icons/androidstudio.png";
import eclipseIcon from "../assets/icons/eclipse.png";
import pycharmIcon from "../assets/icons/pycharm.png";
import gitIcon from "../assets/icons/git.png";

const languages = [
  { name: "Java", icon: javaIcon, scale: 1.50 },
  { name: "React", icon: reactIcon, scale: 1.20 },
  { name: "Python", icon: pythonIcon },
  { name: "C#", icon: csharpIcon, scale: 1.30  },
  { name: "Kotlin", icon: kotlinIcon, scale: 2.00  },
];

const tools = [
  { name: "VS Code", icon: vscodeIcon, scale: 1.00},
  { name: "Visual Studio", icon: visualstudioIcon, scale: 1.90 },
  { name: "Android Studio", icon: androidstudioIcon, scale: 1.20 },
  { name: "Eclipse", icon: eclipseIcon },
  { name: "PyCharm", icon: pycharmIcon },
  { name: "Git", icon: gitIcon, scale: 2.00},
];

function TechStack() {
  return (
    <section className="section" id="tech-stack">
      <h2 className="section-title">Tech Stack</h2>

      <div className="stack-group">
        <h3 className="stack-subtitle">Programming Languages</h3>
        <div className="stack-grid">
          {languages.map((item) => (
            <div className="stack-item" key={item.name}>
              <img
  src={item.icon}
  alt={item.name}
  className="stack-icon"
  style={item.scale ? { transform: `scale(${item.scale})` } : undefined}
/>
              <span className="stack-name">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="stack-group">
  <h3 className="stack-subtitle">Tools & IDE</h3>
  <div className="stack-grid">
    {tools.map((item) => (
      <div className="stack-item" key={item.name}>
        <img
          src={item.icon}
          alt={item.name}
          className="stack-icon"
          style={item.scale ? { transform: `scale(${item.scale})` } : undefined}
        />
        <span className="stack-name">{item.name}</span>
      </div>
    ))}
  </div>
</div>
    </section>
  );
}

export default TechStack;