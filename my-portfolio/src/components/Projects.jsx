import { useState } from "react";
import CyberWatchdogImg from "../assets/projects/CyberWatchdog.png";
import CyberWatchdog1Img from "../assets/projects/CyberWatchdog1.png";
import GuitarImg from "../assets/projects/Guitar.png";
import GuitarI1mg from "../assets/projects/Guitar1.png";
import GuitarI2mg from "../assets/projects/Guitar2.png";
import GuitarI3mg from "../assets/projects/Guitar3.png";
import GuitarI4mg from "../assets/projects/Guitar4.png";
import GuitarI5mg from "../assets/projects/Guitar5.png";
import LSCARYImg from "../assets/projects/LSCARY.png";
import LSCARY1Img from "../assets/projects/LSCARY1.png";
import LSCARY2Img from "../assets/projects/LSCARY2.png";
import LSCARY3Img from "../assets/projects/LSCARY3.png";
import LSCARY4Img from "../assets/projects/LSCARY4.png";
import LSCARY5Img from "../assets/projects/LSCARY5.png";
import LSCARY6Img from "../assets/projects/LSCARY6.png";
import LSCARY7Img from "../assets/projects/LSCARY7.png";
import LSCARY8Img from "../assets/projects/LSCARY8.png";
import LSCARY9Img from "../assets/projects/LSCARY9.png";
import LSCARY10Img from "../assets/projects/LSCARY10.png";
import LSCARY11Img from "../assets/projects/LSCARY11.png";
import DeadlockImg from "../assets/projects/Deadlock.png";
import Deadlock1Img from "../assets/projects/Deadlock1.png";
import Deadlock2Img from "../assets/projects/Deadlock2.png";
import DeadlockI3mg from "../assets/projects/Deadlock3.png";
const projects = [
  {
    title: "Cyber Watchdog",
    description:
      "Our Ongoing Undergraduate Thesis Project - A system that scans and detects Evil Twin Attacks on Free Public Wi-Fi using Machine Learning- Alerts users whether they are connected to a legitimate public network or a fake hotspot set up by a hacker ",
    images: [CyberWatchdogImg, CyberWatchdog1Img],
  },
  {
    title: "GuitarAI",
    description:
      "Our final project in Software Engineering - A Guitar Tutor App that helps users learn how to play the guitar by providing real-time feedback on their playing using AI and computer vision techniques.",
    images: [GuitarImg, GuitarI1mg, GuitarI2mg, GuitarI3mg, GuitarI4mg, GuitarI5mg],
  },
  {
    title: "L-SCARY U",
    description: "Our final project in Application Development and Object-Oriented Programming - A 2D horror-educational game where aliens invaded LSPU Siniloan Campus - the player must navigate through the campus and face various challenges to survive and escape.",
    images: [LSCARYImg, LSCARY1Img, LSCARY2Img, LSCARY3Img, LSCARY4Img, LSCARY5Img, LSCARY6Img, LSCARY7Img, LSCARY8Img, LSCARY9Img, LSCARY10Img, LSCARY11Img ],
  },
  {
    title: "Deadlock Banker's Algorithm Simulator",
    description: "Our final project in Operating Systems - A simulator that demonstrates the Banker's Algorithm for deadlock avoidance in operating systems, allowing users to visualize and understand how the algorithm works in managing resource allocation and preventing deadlocks.",
    images: [DeadlockImg, Deadlock1Img, Deadlock2Img, DeadlockI3mg],
  },
];
function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [imageIndex, setImageIndex] = useState(0);
  const openProject = (project) => {
    setSelectedProject(project);
    setImageIndex(0);
  };
  const closeLightbox = () => {
    setSelectedProject(null);
  };
  const nextImage = () => {
    setImageIndex((i) => (i + 1) % selectedProject.images.length);
  };
  const prevImage = () => {
    setImageIndex(
      (i) => (i - 1 + selectedProject.images.length) % selectedProject.images.length
    );
  };
  return (
    <section className="section" id="projects">
      <h2 className="section-title">Recent Projects</h2>
      <div className="projects-grid">
        {projects.map((p) => (
          <div
            className="project-card"
            key={p.title}
            onClick={() => openProject(p)}
          >
            <div className="project-image-wrapper">
              <img src={p.images[0]} alt={p.title} className="project-image" />
            </div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
  {selectedProject && (
    <div className="lightbox-overlay" onClick={closeLightbox}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={closeLightbox}>
          ✕
        </button>

        {selectedProject.images.length > 1 && (
          <button className="lightbox-arrow lightbox-arrow-left" onClick={prevImage}>
            ‹
          </button>
        )}

        <img
          src={selectedProject.images[imageIndex]}
          alt={selectedProject.title}
          className="lightbox-image"
        />

        {selectedProject.images.length > 1 && (
          <button className="lightbox-arrow lightbox-arrow-right" onClick={nextImage}>
            ›
          </button>
        )}

        <p className="lightbox-caption">
          {selectedProject.title}
          {selectedProject.images.length > 1 &&
            ` (${imageIndex + 1}/${selectedProject.images.length})`}
        </p>
      </div>
    </div>
  )}
</section>
  );
}
export default Projects;