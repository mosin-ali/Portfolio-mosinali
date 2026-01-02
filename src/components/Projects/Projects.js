import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import chatify from "../../Assets/Projects/login.jpg";
import suicide from "../../Assets/Projects/sem6.png";


function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="AGRICULTURE"
              description="The agricultural efficiency can be improved by introducing latest agricultural implements on 
the field for the smooth cultivation of land. Moreover, taking care of the field and crops is 
equally important. Agriculture is pivotal in India's economy, contributing 20% of the nation's income. A recent 
McKinsey report suggests that by 2030, agriculture could add as much as $600 billion to 
India's Gross Domestic Product (GDP), marking a 50% increase over its contribution in 2020"
              ghLink="https://github.com/mosin-ali/projects-min"
             

            />
          </Col>

         

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={suicide}
              isBlog={false}
              title="Dental Health Care "
              description="The application is enhanced as much as possible to avoid errors while inputting data. 
Also it's User Interface are well developed so that any age group person can easily 
use it. This system is developed which can take users data easily without using any 
formal language. Also proper use of validations are done in this web application for 
the security purpose of sensitive data. Dental Health Care System Stands for 
managing data, as it's a fast management system. In this system admin can add 
schedule for their upcoming session in advance and set their availabilty status in 
advance."
              ghLink="https://github.com/Gaunisneha/dentalcare.git"
            />
          </Col>

         
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
