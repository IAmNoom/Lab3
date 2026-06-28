import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import Home from './components/Home';
import About from './components/About';
import News from './components/News';
import Quiz from './components/Quiz';
import Contact from './components/Contact';
import QuizComponent from './components/QuizComponent';

function App() {
  return (
    <Router>
      <Navbar bg="light" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold text-danger">QuizApp</Navbar.Brand>
          <Nav className="me-auto fs-4 fw-normal gap-3">
            <Nav.Link as={NavLink} to="/" end className={({ isActive }) => isActive ? "text-dark fw-bold" : "text-muted"}>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/about" className={({ isActive }) => isActive ? "text-dark fw-bold" : "text-muted"}>About</Nav.Link>
            <Nav.Link as={NavLink} to="/news" className={({ isActive }) => isActive ? "text-dark fw-bold" : "text-muted"}>News</Nav.Link>
            <Nav.Link as={NavLink} to="/quizzes" className={({ isActive }) => isActive ? "text-dark fw-bold" : "text-muted"}>Static Quiz</Nav.Link>
            <Nav.Link as={NavLink} to="/custom-quiz" className={({ isActive }) => isActive ? "text-dark fw-bold" : "text-muted"}>Custom Quiz</Nav.Link>
            <Nav.Link as={NavLink} to="/contact" className={({ isActive }) => isActive ? "text-dark fw-bold" : "text-muted"}>Contact</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/news" element={<News />} />
          <Route path="/quizzes" element={<Quiz />} />
          <Route path="/custom-quiz" element={<QuizComponent />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;