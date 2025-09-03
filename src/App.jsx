import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Header / Navbar */}
      <header className="navbar">
        <h1 className="logo">My Portfolio</h1>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h2>Hi, I'm <span>Sanz Rinayat</span> 👋</h2>
        <p>A beginner web developer learning React and building cool stuff!</p>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I'm just starting my coding journey with React. I love learning new 
          things and want to build amazing websites and projects.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2>Projects</h2>
        <ul>
          <li>✨ Portfolio Website (this one!)</li>
          <li>📘 To-Do App (coming soon)</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: <a href="mailto: sanzrinayat@gmail.com">your-email@gmail.com</a></p>
        <p>GitHub: <a href="https://github.com/your-username" target="_blank" rel="noreferrer">github.com/your-username</a></p>
      </section>
    </div>
  );
}

export default App;
