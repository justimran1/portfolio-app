import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import TypeAnimation from "react-type-animation";
import { motion } from "framer-motion";
import man from "../../../assets/confused-with-phone-expression-character.png";
import "../../../pages/shared/Shared.css";

const Banner = () => (
  <section className="hero parent">
    <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <p className="hero-kicker">Software engineer · Lagos, Nigeria</p>
      <h1 className="hero-title">Imran<br /><span>Olubodun.</span></h1>
      <div className="hero-role">
        <TypeAnimation cursor sequence={["Full-stack developer", 2200, "AI & automation enthusiast", 2200, "Product-minded engineer", 2200]} wrapper="span" repeat={Infinity} />
      </div>
      <p className="hero-description">I build useful digital products, from thoughtful interfaces to dependable APIs and data-backed features. I’m especially interested in practical AI, automation, and software that makes everyday work easier.</p>
      <div className="hero-actions">
        <Link to="/project" className="hero-button hero-button-primary">Explore my work <FaArrowRight /></Link>
        <a className="hero-button hero-button-secondary" href="https://drive.google.com/file/d/14CcomENGEh8AEXvAqqGNOij3dEyr0-c4/view?usp=drive_link" target="_blank" rel="noreferrer">Resume <FaDownload /></a>
        <Link to="/contact" className="hero-button hero-button-secondary">Say hello</Link>
      </div>
    </motion.div>
    <motion.div className="hero-visual" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .12 }}>
      <div className="hero-portrait-wrap"><img src={man} alt="Illustration of Imran Olubodun" className="hero-portrait" /></div>
      <div className="hero-note">Curious by nature.<br />Building with purpose.</div>
    </motion.div>
  </section>
);

export default Banner;
