import React from "react";
import "./about.css";
import ME from "../../assets/pexels-markus-spiske-965345.jpg";
import { FaAward } from "react-icons/fa";
import { ImUsers } from "react-icons/im";
import { GiAtom } from "react-icons/gi";

const About = () => {
  return (
    <section id="about">
      <h5>Get To Know</h5>
      <h2>About Me</h2>

      <div className="container about__container">
        <div className="about__me">
          <div className="about__me-image">
            <img src={ME} alt="Close-up of colorful JavaScript code on a dark screen" loading="lazy" />
          </div>
        </div>
        <div className="about__content">
          <div className="about__cards">
            <article className="about__card">
              <FaAward className="about__icon"/>
              <h5>Experience</h5>
              <small>2 Years Coding</small>
            </article>
            <article className="about__card">
              <ImUsers className="about__icon"/>
              <h5>Clients</h5>
              <small>5 Clients</small>
            </article>
            <article className="about__card">
              <GiAtom className="about__icon"/>
              <h5>Projects</h5>
              <small>13 Projects Completed</small>
            </article>
          </div>
          <p>
            I'm a full stack developer and software engineer. I've built websites for
            Value Haulers, a nationwide trucking business, and Hummingbird Lawn Services,
            a local landscaping business. I work with React, Next.js, Node.js and Python,
            with MongoDB and SQL for data.
          </p>
          <a href="#contact" className="btn btn-primary">Contact</a>
        </div>
      </div>
    </section>
  );
};

export default About;
