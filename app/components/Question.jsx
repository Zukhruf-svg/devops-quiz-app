import React from 'react'
import Options from './options';
import NextButton from './NextButton';

function Question({ question, selectedAnswer, setSelectedAnswer, onNext }) {
  return (
    <div className='border p-4 rounded-md shadow-lg'>
      <h2 className='text-lg font-bold mb-2'>{question.id}. {question.question}</h2>
      <Options 
        options={question.options} 
        selectedAnswer={selectedAnswer} 
        setSelectedAnswer={setSelectedAnswer} 
      />
      {selectedAnswer && (
        <div className='mt-2 text-sm text-gray-600'>
          {selectedAnswer === question.correctAnswer ? (
            <p className='text-green-600'>Correct! 🎉</p>
          ) : (
            <p className='text-red-600'>Wrong ❌</p>
          )}
          <p className='italic'>{question.explanation}</p>
        </div>
      )}
      <NextButton onNext={onNext} disabled={!selectedAnswer} />
    </div>
  );
}

export default Question;
