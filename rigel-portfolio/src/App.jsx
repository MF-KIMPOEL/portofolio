import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [page, setPage] = useState("home");

  const navigate = (target) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pages = { home: Home, about: About, projects: Projects, achievements: Achievements, contact: Contact };
  const PageComponent = pages[page];

  return (
    <>
      <Navbar current={page} navigate={navigate} />
      <PageComponent navigate={navigate} />
      <Footer />
    </>
  );
}
