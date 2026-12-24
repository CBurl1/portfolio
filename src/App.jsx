import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import SentinelQuoteBuilder from "./components/Projects/SentinelQuoteBuilder";
import ResumeNew from "./components/Resume/ResumeNew";
import Privacy from "./components/Privacy";
import Footer from "./components/Footer";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import PageMeta from "./components/PageMeta";
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import "./App.css";

function App() {
  return (
    <Router>
      <PageMeta />
      <div className="App">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <ScrollToTop />
        <main id="main-content" tabIndex="-1"><Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project" element={<Projects />} />
          <Route path="/project/sentinel-quote-builder" element={<SentinelQuoteBuilder />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<ResumeNew />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes></main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

