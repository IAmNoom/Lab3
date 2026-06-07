// src/Lab3/Score.js
import React, { Component } from 'react';

class Score extends Component {
    render() {
        // Nhận điểm số từ component cha [cite: 15]
        const { score, totalQuestions, onRestart } = this.props;

        return (
            <div className="score-container" style={{ padding: '20px', fontFamily: 'sans-serif' }}>
                {/* Hiển thị màn hình kết thúc [cite: 21, 22] */}
                <h2>Quiz Ended</h2>
                <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
                    Your Score: {score} / {totalQuestions}
                </p>
                
                {/* Nút để người dùng chơi lại (Replay) [cite: 16] */}
                <button 
                    onClick={onRestart}
                    style={{
                        padding: '10px 20px',
                        fontSize: '16px',
                        backgroundColor: '#0066cc',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Try Again
                </button>
            </div>
        );
    }
}

export default Score;