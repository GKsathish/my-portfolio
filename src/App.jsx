import React from "react";
import {
  Container,
  Navbar,
  Nav,
  Button,
  Card,
  Row,
  Col
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function App() {
  return (
    <>
      {/* ================= NAVBAR ================= */}
      <Navbar
        bg="dark"
        variant="dark"
        expand="lg"
        fixed="top"
        collapseOnSelect
        className="shadow-sm"
      >
        <Container>
          <Navbar.Brand href="#home" className="fw-bold">
           Gandhaviti Sathish Kumar Reddy
          </Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#skills">Skills</Nav.Link>
              <Nav.Link href="#experience">Experience</Nav.Link>
              <Nav.Link href="#projects">Projects</Nav.Link>
              <Nav.Link href="#education">Education</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="min-vh-100 d-flex align-items-center text-white text-center"
        style={{
          background: "linear-gradient(135deg, #7ca1d8ff, #6610f2)",
          paddingTop: "80px"
        }}
      >
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <h1 className="fw-bold display-4 display-md-3">
                Gandhaviti Sathish Kumar Reddy
              </h1>
              <p className="lead mt-3">
                Full Stack Web Developer | MERN Stack | React.js | Gaming UI
              </p>
              <p className="fs-5">
                3+ years experience building scalable dashboards, real-time
                APIs, and online gaming interfaces.
              </p>

              <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 mt-4">
                <Button size="lg" variant="light" href="#contact">
                  Hire Me
                </Button>
                <Button
                  size="lg"
                  variant="outline-light"
                  href="https://github.com/GKsathish"
                  target="_blank"
                >
                  <i className="bi bi-github me-2"></i>GitHub
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-5 bg-light">
        <Container>
          <h2 className="text-center fw-bold mb-4">Professional Summary</h2>
          <Card className="shadow border-0">
            <Card.Body className="p-4 fs-5 text-center">
              Results-driven Full Stack Developer with strong expertise in
              React.js, MERN stack, real-time dashboards, gaming UIs, server
              deployment, and performance optimization.
            </Card.Body>
          </Card>
        </Container>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="py-5">
        <Container>
          <h2 className="text-center fw-bold mb-5">Key Skills</h2>
          <Row className="g-4">
            <Col md={4}>
              <Card className="h-100 shadow border-0 text-center p-4">
                <i className="bi bi-code-slash display-4 text-primary mb-3"></i>
                <h5>Frontend</h5>
                <ul className="list-unstyled">
                  <li>React.js</li>
                  <li>Redux</li>
                  <li>TypeScript</li>
                  <li>JavaScript</li>
                  <li>HTML, CSS</li>
                  <li>Bootstrap, Tailwind</li>
                </ul>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 shadow border-0 text-center p-4">
                <i className="bi bi-server display-4 text-success mb-3"></i>
                <h5>Backend</h5>
                <ul className="list-unstyled">
                  <li>Node.js</li>
                  <li>Express.js</li>
                  <li>REST APIs</li>
                  <li>MongoDB</li>
                  <li>MySQL</li>
                </ul>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 shadow border-0 text-center p-4">
                <i className="bi bi-cloud display-4 text-info mb-3"></i>
                <h5>DevOps & Tools</h5>
                <ul className="list-unstyled">
                  <li>Nginx, Apache</li>
                  <li>Linux</li>
                  <li>Git, GitHub</li>
                  <li>SSL, Reverse Proxy</li>
                  <li>Agile</li>
                </ul>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section id="experience" className="py-5 bg-light">
        <Container>
          <h2 className="text-center fw-bold mb-5">Experience</h2>

          <Card className="shadow mb-4">
            <Card.Body>
              <h5>Software Engineer — GGNXT Consulting LLP</h5>
              <p className="text-muted">Mar 2025 – Present</p>
              <ul>
                <li>Developed React dashboards & slot game UIs</li>
                <li>Integrated real-time APIs</li>
                <li>Optimized performance (30% faster load)</li>
                <li>Deployed apps using Nginx</li>
              </ul>
            </Card.Body>
          </Card>

          <Card className="shadow">
            <Card.Body>
              <h5>Software Engineer — Pyro Holdings Pvt Ltd</h5>
              <p className="text-muted">Mar 2022 – Feb 2025</p>
              <ul>
                <li>Built React portals for payments & entertainment</li>
                <li>Improved API performance by 15%</li>
                <li>Mentored 5 developers</li>
                <li>Managed Apache & Nginx servers</li>
              </ul>
            </Card.Body>
          </Card>
        </Container>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="py-5">
        <Container>
          <h2 className="text-center fw-bold mb-5">Projects</h2>
          <Row className="g-4">
            <Col md={6}>
              <Card className="shadow h-100">
                <Card.Body>
                  <h5>Ritzzygames Admin Panel</h5>
                  <p className="text-muted">
                    MERN Stack | Slot Games Dashboard
                  </p>
                  <a
                    href="https://admin-dev.ritzzygames.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                  <ul className="mt-2">
                    <li>React + Redux + TypeScript</li>
                    <li>Real-time analytics</li>
                    <li>Secure APIs</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow h-100">
                <Card.Body>
                  <h5>Mobile Masala & Payment Portals</h5>
                  <p className="text-muted">React.js Applications</p>
                  <ul>
                    <li>Optimized UI</li>
                    <li>25% higher engagement</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= EDUCATION ================= */}
      <section id="education" className="py-5 bg-light">
        <Container>
          <h2 className="text-center fw-bold mb-4">Education</h2>
          <Card className="shadow text-center">
            <Card.Body>
              <h5>B.Tech – Electrical & Electronics Engineering</h5>
              <p className="text-muted">
                G. Pullaiah College of Engineering & Technology
              </p>
              <p>2014 – 2018 | GPA: 7.6</p>
              <hr />
              <p>
                Languages: English | Telugu | Hindi
              </p>
            </Card.Body>
          </Card>
        </Container>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="py-5 bg-dark text-white text-center">
        <Container>
          <h2 className="fw-bold mb-3">Get In Touch</h2>
          <p>
            <i className="bi bi-telephone me-2"></i>+91 9705777104
          </p>
          <p>
            <i className="bi bi-envelope me-2"></i>
            reddykumarsathish@gmail.com
          </p>

          <div className="fs-3">
            <a
              href="https://linkedin.com/in/sathish-kumar-reddy-gandhaviti"
              className="text-white mx-3"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-linkedin"></i>
            </a>
            <a
              href="https://github.com/GKsathish"
              className="text-white mx-3"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-github"></i>
            </a>
          </div>

          <p className="mt-3">
            © 2025 Gandhaviti Sathish Kumar Reddy
          </p>
        </Container>
      </section>
    </>
  );
}

export default App;
