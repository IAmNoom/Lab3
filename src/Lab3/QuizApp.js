// src/Lab3/QuizApp.js
import React, { Component } from 'react';
import Question from './Question';
import Score from './Score';

class QuizApp extends Component {
    constructor(props) {
        super(props);
        // Khởi tạo state đúng chuẩn theo ảnh mẫu của đề bài 
        this.state = {
            questions: [
                {
                    id: 1,
                    question: "What is the capital of France?",
                    options: ["Paris", "London", "Berlin", "Madrid"],
                    answer: "Paris"
                },
                {
                    id: 2,
                    question: "What is the largest planet in our solar system?",
                    options: ["Jupiter", "Saturn", "Mars", "Earth"],
                    answer: "Jupiter"
                }
                // Bạn có thể thêm nhiều câu hỏi khác ở đây 
            ],
            currentQuestion: 0,
            score: 0,
            quizEnd: false
        };
    }

    // Hàm xử lý khi người dùng chọn một câu trả lời [cite: 8, 12]
    handleAnswerSelected = (selectedOption) => {
        const { questions, currentQuestion, score } = this.state;
        const currentQuizData = questions[currentQuestion];
        
        let newScore = score;
        
        // Kiểm tra xem câu trả lời có khớp với đáp án chính xác không [cite: 18]
        if (selectedOption === currentQuizData.answer) {
            newScore = score + 1; // Nếu đúng thì tăng điểm [cite: 19]
        }

        const nextQuestion = currentQuestion + 1;
        
        // Kiểm tra xem đã hết bộ câu hỏi chưa [cite: 20]
        if (nextQuestion < questions.length) {
            this.setState({
                score: newScore,
                currentQuestion: nextQuestion // Chuyển sang câu hỏi tiếp theo [cite: 20]
            });
        } else {
            // Nếu đã trả lời hết câu hỏi thì kết thúc quiz [cite: 22]
            this.setState({
                score: newScore,
                quizEnd: true
            });
        }
    };

    // Hàm để chơi lại từ đầu [cite: 16]
    handleRestartQuiz = () => {
        this.setState({
            currentQuestion: 0,
            score: 0,
            quizEnd: false
        });
    };

    render() {
        const { questions, currentQuestion, score, quizEnd } = this.state;

        return (
            <div className="quiz-app-main">
                {/* Nếu quizEnd là true, hiển thị component kết quả. Ngược lại hiển thị câu hỏi [cite: 22, 23] */}
                {quizEnd ? (
                    <Score 
                        score={score} 
                        totalQuestions={questions.length} 
                        onRestart={this.handleRestartQuiz}
                    />
                ) : (
                    <Question 
                        questionNumber={currentQuestion + 1}
                        questionData={questions[currentQuestion]}
                        onAnswerSelected={this.handleAnswerSelected}
                    />
                )}
            </div>
        );
    }
}

export default QuizApp;