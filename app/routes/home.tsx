import type { Route } from "./+types/home";
import Navbar from "../../components/Navbar";
import Button from "../../components/ui/Button";
import { ArrowRight, Layers, Clock, ArrowUpRight } from "lucide-react";
import Upload from "../../components/Upload";
import { useNavigate } from "react-router";
import { MAX_UPLOAD_SIZE_MB } from "../../lib/constants";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const navigate = useNavigate();
  const handleUploadComplete = async (base64Image: string) => {
    const newId = Date.now().toString();

    navigate(`/visualizer/${newId}`);

    return true;
  };

  return (
    <div className="home">
      <Navbar />

      {/* Hero section */}
      <section className="hero">
        <div className="announce">
          <div className="dot">
            <div className="pulse"></div>
          </div>
          <p>Introducing Roomation 2.0</p>
        </div>
        <h1>Build beautiful spaces at the speed of thought with Roomation</h1>

        <p className="subtitle">
          Roomation is an AI-first design environment that helps you visualize,
          render, and ship architectural projects faster than ever.
        </p>

        <div className="actions">
          <a href="#upload" className="cta">
            Start Building <ArrowRight className="icon" />
          </a>

          <Button variant="outline" size="lg" className="demo">
            Watch Demo
          </Button>
        </div>

        <div id="upload" className="upload-shell">
          <div className="grid-overlay" />
          <div className="upload-card">
            <div className="upload-head">
              <div className="upload-icon">
                <Layers className="icon" />
              </div>
              <h3>Upload your floor plan</h3>
              <p>Supports JPG, PNG formats up to {MAX_UPLOAD_SIZE_MB}MB</p>
            </div>
            {/* <Upload /> */}
            <Upload onComplete={handleUploadComplete} />
          </div>
        </div>
      </section>

      <section className="projects">
        <div className="section-inner">
          <div className="section-head">
            <div className="copy">
              <h2>Projects</h2>
              <p className="">
                Your latest work and shared community projects, all in one
                place.
              </p>
            </div>
          </div>
          <div className="projects-grid">
            <div className="project-card group">
              <div className="preview">
                <img
                  src="https://roomify-mlhuk267-dfwu1i.puter.site/projects/1770803585402/rendered.png"
                  alt="Project"
                />
                <div className="badge">
                  <span>Community</span>
                </div>
              </div>

              <div className="card-body">
                <div className="">
                  <h3>Project West End</h3>

                  <div className="meta">
                    <Clock size={12} />
                    <span>{new Date("01.03.2026").toLocaleDateString()}</span>
                    <span>By kblDesigners</span>
                  </div>
                </div>
                <div className="arrow">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
