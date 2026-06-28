// src/Lab4/QuizComponent.js
import React, { useContext, useState } from 'react';
import { QuizContext, QuizProvider } from './QuizContext';
import { Container, Card, Form, Button, Row, Col } from 'react-bootstrap';
import QuestionDisplay from './QuestionDisplay';
import QuizCompleted from './QuizCompleted';

const QuizContent = () => {
    const { isCompleted, addQuestion } = useContext(QuizContext);

    const initialFormState = {
        question: '',
        answers: ['', '', ''],
        correctAnswer: ''
    };

    const [newQuestionData, setNewQuestionData] = useState(initialFormState);

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const { question, answers, correctAnswer } = newQuestionData;

        if (!question || !correctAnswer || answers.some(ans => !ans)) {
            alert('Vui lòng điền đầy đủ thông tin câu hỏi!');
            return;
        }

        const newQuiz = {
            question: question,
            answers: [...answers],
            correctAnswer: correctAnswer
        };

        addQuestion(newQuiz); 

        setNewQuestionData(initialFormState);
        alert('Đã thêm câu hỏi tự chọn thành công vào bộ đề!');
    };

    return (
        <Container>
            <Card className="mb-5 shadow-sm" style={{ maxWidth: '600px', margin: 'auto' }}>
                <Card.Header as="h3">Tùy biến câu hỏi của bạn</Card.Header>
                <Card.Body>
                    <Form onSubmit={handleFormSubmit}>
                        <Form.Group as={Row} className="mb-3" controlId="formQuestion">
                            <Form.Label column sm={3}>Nội dung câu hỏi:</Form.Label>
                            <Col sm={9}>
                                <Form.Control type="text" name="question" value={newQuestionData.question} onChange={(e) => setNewQuestionData({ ...newQuestionData, question: e.target.value })} />
                            </Col>
                        </Form.Group>

                        {newQuestionData.answers.map((ans, i) => (
                            <Form.Group as={Row} className="mb-3" controlId={`formAnswer${i}`} key={i}>
                                <Form.Label column sm={3}>Tùy chọn {i + 1}:</Form.Label>
                                <Col sm={9}>
                                    <Form.Control type="text" name={`answer-${i}`} value={ans} onChange={(e) => {
                                        const updated = [...newQuestionData.answers];
                                        updated[i] = e.target.value;
                                        setNewQuestionData({ ...newQuestionData, answers: updated });
                                    }} />
                                </Col>
                            </Form.Group>
                        ))}

                        <Form.Group as={Row} className="mb-3" controlId="formCorrectAnswer">
                            <Form.Label column sm={3} className="fw-bold text-success">Đáp án chính xác:</Form.Label>
                            <Col sm={9}>
                                <Form.Control type="text" name="correctAnswer" value={newQuestionData.correctAnswer} onChange={(e) => setNewQuestionData({ ...newQuestionData, correctAnswer: e.target.value })} />
                            </Col>
                        </Form.Group>

                        <Button variant="success" type="submit">Thêm vào danh sách câu hỏi</Button>
                    </Form>
                </Card.Body>
            </Card>

            <hr className="my-4" style={{ maxWidth: '600px', margin: 'auto' }} />

            {isCompleted ? <QuizCompleted /> : <QuestionDisplay />}
        </Container>
    );
};

const QuizComponent = () => {
    return (
        <QuizProvider>
            <QuizContent />
        </QuizProvider>
    );
};

export default QuizComponent;