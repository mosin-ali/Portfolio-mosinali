import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Mosinali Manasiya</span>{" "}
            from <span className="purple">Gujrat, India</span>.
            <br />
            I’m currently working as a{" "}
            <span className="purple">Software Developer ,Web developer</span> at{" "}
            <span className="purple">QA Automation </span>.
            <br />I hold an Integrated M.C.A. (UTU ) in Running{" "}
            <span className="purple">Computer Science</span> from{" "}
            
            <br />
            <br />
       
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Mosinali</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
