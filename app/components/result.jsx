import React from 'react'

function Result({ score, total }) {
  return (
    <div className='text-center p-6 bg-gray-100 rounded-md'>
      <h2 className='text-xl font-bold'>Quiz Completed 🎉</h2>
      <p className='text-lg mt-2'>You scored <span className='font-bold'>{score}/{total}</span></p>
      <button 
        onClick={() => window.location.reload()}
        className='mt-4 px-4 py-2 bg-blue-500 text-white rounded'
      >
        Restart Quiz
      </button>
    </div>
  );
}

export default Result;
