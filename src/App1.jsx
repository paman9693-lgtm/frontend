import { useState } from "react";
import Alert from "react-bootstrap/Alert";
import Badge from "react-bootstrap/Badge";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Row from "react-bootstrap/Row";
import Table from "react-bootstrap/Table";
import Carousel from "react-bootstrap/Carousel";

const programs = [
  {
    name: "Business & Management",
    category: "UNDERGRADUATE",
    duration: "3 years",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85",
    description:
      "Build the confidence and practical skills to lead teams and shape the future of business.",
  },
  {
    name: "Computer Science",
    category: "UNDERGRADUATE",
    duration: "4 years",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
    description:
      "Turn your curiosity into technology that makes a meaningful difference in the world.",
  },
  {
    name: "Arts & Humanities",
    category: "UNDERGRADUATE",
    duration: "3 years",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85",
    description:
      "Explore ideas, culture and creativity while finding your own voice and perspective.",
  },
];

const courseRows = [
  ["Business & Management", "BBA", "3 years", "Sep 2027"],
  ["Computer Science", "B.Sc.", "4 years", "Sep 2027"],
  ["Arts & Humanities", "B.A.", "3 years", "Sep 2027"],
];

const slides = [
  {
    eyebrow: "A PLACE TO BECOME",
    title: "Your next chapter starts here.",
    text: "Discover what inspires you, find your people, and build a future that feels like yours.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=2000&q=90",
  },
  {
    eyebrow: "LEARN BY DOING",
    title: "Big ideas. Real-world impact.",
    text: "Learn alongside passionate faculty and put your knowledge to work from day one.",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2000&q=90",
  },
  {
    eyebrow: "FIND YOUR COMMUNITY",
    title: "Make campus your own.",
    text: "Join a welcoming community where new friendships and opportunities are around every corner.",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=2000&q=90",
  },
];

function markImageUnavailable(event) {
  event.currentTarget.hidden = true;
  event.currentTarget.parentElement.classList.add("image-fallback");
}

function Bhopal() {
  const [showApplication, setShowApplication] = useState(false);
  const [applicationSent, setApplicationSent] = useState(false);
  const [newsletterSent, setNewsletterSent] = useState(false);

  function openApplication() {
    setApplicationSent(false);
    setShowApplication(true);
  }

  function handleApplicationSubmit(event) {
    event.preventDefault();
    setApplicationSent(true);
  }

  function handleNewsletterSubmit(event) {
    event.preventDefault();
    setNewsletterSent(true);
  }

  return (
    <>
      <Alert className="announcement-bar mb-0 rounded-0 border-0 text-center">
        Applications for Fall 2027 are open.{" "}
        <button className="announcement-link" onClick={openApplication}>
          Start your application <span aria-hidden="true">→</span>
        </button>
      </Alert>

      <Navbar expand="lg" className="site-navbar sticky-top">
        <Container>
          <Navbar.Brand href="#home" className="college-brand">
            <span className="brand-mark">N</span>
            <span>
              NIDA<span className="brand-light">COLLEGE</span>
            </span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="college-navigation" />
          <Navbar.Collapse id="college-navigation">
            <Nav className="ms-auto align-items-lg-center">
              <Nav.Link href="#about">About</Nav.Link>
              <NavDropdown title="Academics" id="academics-menu">
                <NavDropdown.Item href="#programs">Explore programs</NavDropdown.Item>
                <NavDropdown.Item href="#admissions">Admissions</NavDropdown.Item>
              </NavDropdown>
              <Nav.Link href="#campus">Campus life</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
              <Button className="nav-apply-button ms-lg-3" onClick={openApplication}>
                Apply now
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main>
        <section id="home" className="hero-section">
          <Carousel fade controls indicators interval={5500} pause="hover">
            {slides.map((slide) => (
              <Carousel.Item key={slide.title}>
                <img
                  className="d-block w-100 hero-image"
                  src={slide.image}
                  alt="Students enjoying college life"
                  onError={markImageUnavailable}
                />
                <div className="hero-shade" />
                <Carousel.Caption className="hero-caption">
                  <span className="eyebrow">{slide.eyebrow}</span>
                  <h1>{slide.title}</h1>
                  <p>{slide.text}</p>
                  <div className="hero-actions">
                    <Button className="button-primary" href="#programs">
                      Explore programs <span aria-hidden="true">→</span>
                    </Button>
                    <Button
                      variant="outline-light"
                      className="button-outline-light"
                      onClick={openApplication}
                    >
                      Apply to Nida
                    </Button>
                  </div>
                </Carousel.Caption>
              </Carousel.Item>
            ))}
          </Carousel>
        </section>

        <section className="stats-strip" aria-label="Nida College at a glance">
          <Container>
            <Row className="g-4">
              <Col xs={6} md={3}>
                <div className="stat-item">
                  <strong>25+</strong>
                  <span>Career-focused programs</span>
                </div>
              </Col>
              <Col xs={6} md={3}>
                <div className="stat-item">
                  <strong>12:1</strong>
                  <span>Student-to-faculty ratio</span>
                </div>
              </Col>
              <Col xs={6} md={3}>
                <div className="stat-item">
                  <strong>40+</strong>
                  <span>Student clubs and societies</span>
                </div>
              </Col>
              <Col xs={6} md={3}>
                <div className="stat-item">
                  <strong>92%</strong>
                  <span>Graduate employment rate</span>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        <section id="about" className="section-padding about-section">
          <Container>
            <Row className="align-items-center g-5">
              <Col lg={6}>
                <div className="about-image-wrap">
                  <img
                    className="about-image"
                    src="https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1100&q=85"
                    alt="Students studying together on campus"
                    onError={markImageUnavailable}
                  />
                  <div className="image-note">
                    <strong>Since 1998</strong>
                    <span>Growing curious minds</span>
                  </div>
                </div>
              </Col>
              <Col lg={6}>
                <span className="section-kicker">WELCOME TO NIDA</span>
                <h2 className="section-title">
                  More than a college.
                  <br />
                  <span>A place to belong.</span>
                </h2>
                <p className="section-copy">
                  Your education should open doors and help you discover what
                  you&apos;re capable of. At Nida, you&apos;ll find supportive
                  teachers, hands-on learning and a community that wants to see
                  you thrive.
                </p>
                <p className="section-copy">
                  Whether you&apos;re taking your first step or changing
                  direction, we&apos;ll help you make it count.
                </p>
                <Button variant="link" className="text-link p-0" href="#campus">
                  Get to know us <span aria-hidden="true">→</span>
                </Button>
              </Col>
            </Row>
          </Container>
        </section>

        <section id="programs" className="section-padding programs-section">
          <Container>
            <div className="section-heading">
              <div>
                <span className="section-kicker">FIND YOUR DIRECTION</span>
                <h2 className="section-title">A program for what&apos;s next.</h2>
              </div>
              <p className="section-copy">
                Start with what excites you. We&apos;ll help you turn it into a
                path forward.
              </p>
            </div>
            <Row className="g-4">
              {programs.map((program) => (
                <Col md={6} lg={4} key={program.name}>
                  <Card className="program-card h-100">
                    <div className="program-image-frame">
                      <Card.Img
                        variant="top"
                        src={program.image}
                        alt=""
                        onError={markImageUnavailable}
                      />
                    </div>
                    <Card.Body>
                      <div className="program-meta">
                        <Badge className="program-badge">{program.category}</Badge>
                        <span>{program.duration}</span>
                      </div>
                      <Card.Title>{program.name}</Card.Title>
                      <Card.Text>{program.description}</Card.Text>
                      <Button
                        variant="link"
                        className="text-link p-0"
                        href="#admissions"
                      >
                        Learn more <span aria-hidden="true">→</span>
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        <section id="admissions" className="section-padding admissions-section">
          <Container>
            <Row className="align-items-center g-5">
              <Col lg={5}>
                <span className="section-kicker">YOUR JOURNEY STARTS HERE</span>
                <h2 className="section-title">
                  Take the first step.
                  <br />
                  We&apos;ll take it with you.
                </h2>
                <p className="section-copy">
                  Applications for the Fall 2027 semester are open. Find your
                  course and see how simple applying can be.
                </p>
                <Button className="button-primary" onClick={openApplication}>
                  Start your application <span aria-hidden="true">→</span>
                </Button>
              </Col>
              <Col lg={7}>
                <div className="table-card">
                  <div className="table-heading">
                    <div>
                      <span className="section-kicker">FALL 2027</span>
                      <h3>Popular programs</h3>
                    </div>
                    <span className="open-badge">Now open</span>
                  </div>
                  <Table responsive className="program-table align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Program</th>
                        <th>Degree</th>
                        <th>Length</th>
                        <th>Starts</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courseRows.map(([name, degree, duration, start]) => (
                        <tr key={name}>
                          <td>{name}</td>
                          <td>{degree}</td>
                          <td>{duration}</td>
                          <td>{start}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        <section id="campus" className="section-padding campus-section">
          <Container>
            <Row className="align-items-end g-3 mb-4">
              <Col md={8}>
                <span className="section-kicker">LIFE AT NIDA</span>
                <h2 className="section-title mb-0">
                  Come for the learning.
                  <br />
                  Stay for the people.
                </h2>
              </Col>
              <Col md={4}>
                <p className="section-copy mb-0">
                  Find your crew, try something new and make memories that last
                  beyond graduation.
                </p>
              </Col>
            </Row>
            <Row className="g-4">
              <Col md={4}>
                <div className="campus-feature">
                  <span className="feature-number">01</span>
                  <h3>Find your people</h3>
                  <p>
                    Join student clubs, meet new friends and make campus feel
                    like home.
                  </p>
                </div>
              </Col>
              <Col md={4}>
                <div className="campus-feature">
                  <span className="feature-number">02</span>
                  <h3>Learn by doing</h3>
                  <p>
                    Take classroom ideas into real projects, internships and
                    community work.
                  </p>
                </div>
              </Col>
              <Col md={4}>
                <div className="campus-feature">
                  <span className="feature-number">03</span>
                  <h3>Get support</h3>
                  <p>
                    From tutoring to career advice, there&apos;s always someone
                    ready to help.
                  </p>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        <section id="contact" className="newsletter-section">
          <Container>
            <Row className="align-items-center g-4">
              <Col lg={6}>
                <span className="section-kicker">STAY IN THE LOOP</span>
                <h2>Good things start with a hello.</h2>
                <p>
                  Get campus news, upcoming events and helpful application
                  reminders in your inbox.
                </p>
              </Col>
              <Col lg={6}>
                {newsletterSent ? (
                  <Alert variant="success" className="mb-0">
                    Thanks for trying the demo signup. It isn&apos;t connected
                    to a mailing list yet.
                  </Alert>
                ) : (
                  <Form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                    <Form.Label htmlFor="newsletter-email" className="visually-hidden">
                      Email address
                    </Form.Label>
                    <Form.Control
                      id="newsletter-email"
                      type="email"
                      placeholder="Your email address"
                      required
                    />
                    <Button type="submit" className="button-primary">
                      Sign me up <span aria-hidden="true">→</span>
                    </Button>
                  </Form>
                )}
              </Col>
            </Row>
          </Container>
        </section>
      </main>

      <footer className="site-footer">
        <Container>
          <Row className="g-4 align-items-center">
            <Col md={6}>
              <a className="college-brand footer-brand" href="#home">
                <span className="brand-mark">N</span>
                <span>
                  NIDA<span className="brand-light">COLLEGE</span>
                </span>
              </a>
              <p className="footer-note">
                Learn with purpose. Leave ready for what&apos;s next.
              </p>
            </Col>
            <Col md={6} className="text-md-end">
              <a href="#about">About</a>
              <a href="#programs">Programs</a>
              <a href="#admissions">Admissions</a>
              <p className="copyright">© 2026 Nida College. All rights reserved.</p>
            </Col>
          </Row>
        </Container>
      </footer>

      <Modal
        show={showApplication}
        onHide={() => setShowApplication(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Start your Nida application</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {applicationSent ? (
            <Alert variant="success" className="mb-0">
              Thanks for trying the demo form. No information was sent to a
              live admissions service.
            </Alert>
          ) : (
            <>
              <p className="modal-intro">
                Tell us a little about yourself. This demo form isn&apos;t
                connected to a live admissions service.
              </p>
              <Form onSubmit={handleApplicationSubmit}>
                <Form.Group className="mb-3" controlId="applicant-name">
                  <Form.Label>Your name</Form.Label>
                  <Form.Control type="text" placeholder="e.g. Alex Morgan" required />
                </Form.Group>
                <Form.Group className="mb-3" controlId="applicant-email">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-4" controlId="applicant-program">
                  <Form.Label>Program you&apos;re interested in</Form.Label>
                  <Form.Select defaultValue="" required>
                    <option value="" disabled>
                      Choose a program
                    </option>
                    {programs.map((program) => (
                      <option key={program.name} value={program.name}>
                        {program.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Button type="submit" className="button-primary w-100">
                  Send my enquiry <span aria-hidden="true">→</span>
                </Button>
              </Form>
            </>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
}

export default Bhopal;
