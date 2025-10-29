import React from 'react'

function Options({ options, selectedAnswer, setSelectedAnswer }) {
  return (
    <div className='flex flex-col gap-2'>
      {options.map(option => (
        <button 
          key={option} 
          onClick={() => setSelectedAnswer(option)}
          className={`px-4 py-2 border rounded ${
            selectedAnswer === option ? 'bg-blue-500 text-white' : 'bg-gray-200'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Options;
