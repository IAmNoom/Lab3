import React, { Component } from 'react';

class Question extends Component {
    render() {
        // Nhận dữ liệu và hàm xử lý từ Component cha truyền xuống qua props 
        const { questionData, questionNumber, onAnswerSelected } = this.props;

        return (
            <div className="question-container" style={{ padding: '20px', fontFamily: 'sans-serif' }}>
                {/* Hiển thị số thứ tự câu hỏi  */}
                <h2>Question {questionNumber}</h2>
                {/* Hiển thị nội dung câu hỏi [cite: 11, 21] */}
                <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{questionData.question}</p>
                
                {/* Hiển thị danh sách các lựa chọn đáp án [cite: 11, 21] */}
                <div className="options-list" style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '500px' }}>
                    {questionData.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => onAnswerSelected(option)}
                            style={{
                                textAlign: 'left',
                                padding: '15px',
                                fontSize: '18px',
                                color: '#0066cc',
                                backgroundColor: '#ffffff',
                                border: '1px solid #e0e0e0',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                transition: 'background 0.2s'
                            }}
                            onMouseOver={(e) => e.target.style.backgroundColor = '#f5f5f5'}
                            onMouseOut={(e) => e.target.style.backgroundColor = '#ffffff'}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </div>
        );
    }
}

export default Question;
