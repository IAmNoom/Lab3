import React, { useState } from 'react';
import { Card, Button, Form, Alert, Row, Col } from 'react-bootstrap';

// 1. Mảng dữ liệu lưu thông tin câu hỏi và các lựa chọn (Đề bài yêu cầu)
const quizQuestions = [
  {
    id: 1,
    question: "What is the primary benefit of using React Router?",
    options: [
      "To directly manage global application state.",
      "To enable dynamic, single-page application navigation without page reloads.",
      "To optimize database queries on the backend.",
      "To automatically style components using Bootstrap."
    ],
    correctAnswer: "To enable dynamic, single-page application navigation without page reloads."
  },
  {
    id: 2,
    question: "Which component is used to render the specific element based on the current URL path?",
    options: [
      "<BrowserRouter>",
      "<Link>",
      "<Routes> and <Route>",
      "<Navigation>"
    ],
    correctAnswer: "<Routes> and <Route>"
  },
  {
    id: 3,
    question: "In React Bootstrap, which property activates the validation styles for a Form?",
    options: [
      "validated={true}",
      "checkValidity()",
      "noValidate",
      "hasValidation"
    ],
    correctAnswer: "validated={true}"
  }
];

const QuestionCard = ({ data, questionNumber, onSelectAnswer, selectedAnswer, showResult }) => {
  return (
    <Card className="mb-4 border-0 shadow-sm">
      <Card.Body>
        <Card.Title className="fs-5 fw-bold mb-3 text-dark">
          Question {questionNumber}: {data.question}
        </Card.Title>
        <Form>
          {data.options.map((option, index) => {
            // Logic đổi màu hiển thị đáp án đúng/sai sau khi submit
            let labelClass = "text-dark";
            if (showResult) {
              if (option === data.correctAnswer) labelClass = "text-success fw-bold";
              else if (option === selectedAnswer && selectedAnswer !== data.correctAnswer) labelClass = "text-danger text-decoration-line-through";
            }

            return (
              <Form.Check
                key={index}
                type="radio"
                id={`q-${data.id}-opt-${index}`}
                name={`question-${data.id}`}
                label={<span className={labelClass}>{option}</span>}
                value={option}
                checked={selectedAnswer === option}
                onChange={() => onSelectAnswer(data.id, option)}
                disabled={showResult} // Khóa không cho chọn lại sau khi đã xem kết quả
                className="mb-2 fs-6"
              />
            );
          })}
        </Form>
      </Card.Body>
    </Card>
  );
};

const Quiz = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  // Hàm cập nhật đáp án khi người dùng click chọn
  const handleSelectAnswer = (questionId, selectedOption) => {
    setAnswers({
      ...answers,
      [questionId]: selectedOption
    });
  };

  const handleSubmitQuiz = (e) => {
    e.preventDefault();
    let currentScore = 0;
    quizQuestions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        currentScore += 1;
      }
    });
    setScore(currentScore);
    setSubmitted(true);
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setScore(null);
    setSubmitted(false);
  };

  return (
    <div className="py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-danger m-0">Knowledge Quiz</h2>
        {submitted && (
          <Button variant="outline-secondary" onClick={handleResetQuiz}>
            Try Again
          </Button>
        )}
      </div>

      {submitted && (
        <Alert variant={score === quizQuestions.length ? "success" : "info"} className="mb-4 shadow-sm border-0">
          <Alert.Heading className="fw-bold">Quiz Completed!</Alert.Heading>
          <p className="fs-5 m-0">
            Your Score: <strong>{score} / {quizQuestions.length}</strong> ({Math.round((score / quizQuestions.length) * 100)}%)
          </p>
        </Alert>
      )}

      <Row>
        <Col lg={12}>
          {quizQuestions.map((q, index) => (
            <QuestionCard
              key={q.id}
              data={q}
              questionNumber={index + 1}
              onSelectAnswer={handleSelectAnswer}
              selectedAnswer={answers[q.id]}
              showResult={submitted}
            />
          ))}
        </Col>
      </Row>

      {!submitted && (
        <div className="text-end mt-2 mb-5">
          <Button 
            variant="primary" 
            size="lg" 
            onClick={handleSubmitQuiz}
            disabled={Object.keys(answers).length < quizQuestions.length} // Chỉ cho nộp khi đã tích đủ câu hỏi
          >
            Submit Quiz
          </Button>
        </div>
      )}
    </div>
  );
};

export default Quiz;