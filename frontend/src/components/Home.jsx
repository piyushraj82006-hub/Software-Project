import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1 className="title">Reel Learning Platform</h1>
      <p className="subtitle">
        Upload PDFs and learn through AI-generated reels.
      </p>

      <div className="buttons">
        <button className="btn primary" onClick={() => navigate("/login")}>
          Login
        </button>

        <button className="btn secondary" onClick={() => navigate("/upload")}>
          Upload PDF
        </button>
      </div>
    </div>
  );
}

export default Home;
