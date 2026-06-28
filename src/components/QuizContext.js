// src/Lab4/QuizContext.js
import React, { createContext, useState } from 'react';
import { quizData } from './QuizData';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
    const [questions, setQuestions] = useState(quizData); 
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(''); 
    const [score, setScore] = useState(0);
    const [isCompleted, setIsCompleted] = useState(false);

    const addQuestion = (newQuestion) => {
        setQuestions([...questions, newQuestion]); 
    };

    const handleNextQuestion = () => {
        const currentQuiz = questions[currentQuestionIndex];
        
        if (selectedAnswer === currentQuiz.correctAnswer) {
            setScore(prevScore => prevScore + 1); 
        }

        if (currentQuestionIndex + 1 < questions.length) {
            setCurrentQuestionIndex(prevIndex => prevIndex + 1);
            setSelectedAnswer(''); 
        } else {
            setIsCompleted(true);
        }
    };

    const resetQuiz = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswer('');
        setScore(0);
        setIsCompleted(false);
    };

    return (
        <QuizContext.Provider value={{
            questions,
            currentQuestionIndex,
            selectedAnswer,
            setSelectedAnswer,
            score,
            isCompleted,
            addQuestion,
            handleNextQuestion,
            resetQuiz
        }}>
            {children}
        </QuizContext.Provider>
    );
};