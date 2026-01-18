import "./index.css";
import { useEffect } from "react";
import "./index.css";

function App() {
  useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.2 }
  );

  const hiddenElements = document.querySelectorAll(".hidden");
  hiddenElements.forEach((el) => observer.observe(el));
}, []);

  return (
    <div className="container">

      {/* Hero Section */}
      <section className="hero">
        <h1>Pakistan’s Economy & The Power of Your Vote</h1>
        <p>
          Understanding how elections influence economic stability,
          public welfare, and national growth.
        </p>
      </section>

      {/* Why It Matters */}
      <section className="section">
        <h2>Why It Matters</h2>
        <p className="text">
          Economic policies directly affect inflation, employment,
          education, and healthcare. These policies are shaped by
          governments elected through public voting.
        </p>
      </section>

      {/* Cards Section */}
      <section className="cards-section">
        <h2>Key Economic Challenges</h2>

        <div className="cards">
          <div className="card">
            <h3>Inflation</h3>
            <p>
              Rising prices reduce purchasing power and increase
              financial pressure on households.
            </p>
          </div>

          <div className="card">
            <h3>Youth Unemployment</h3>
            <p>
              Limited job opportunities affect young graduates and
              slow economic progress.
            </p>
          </div>

          <div className="card">
            <h3>National Debt</h3>
            <p>
              High debt impacts development spending and increases
              reliance on foreign loans.
            </p>
          </div>

          <div className="card">
            <h3>Business Growth</h3>
            <p>
              Stable policies encourage investment and support
              small and large businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Elections Impact */}
      <section className="section light">
        <h2>Role of Elections</h2>
        <p className="text">
          Elections decide leadership, and leadership defines
          economic direction. Responsible voting strengthens
          democratic and economic institutions.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Pakistan Economy Awareness</p>
      </footer>

    </div>
  );
}

export default App;
