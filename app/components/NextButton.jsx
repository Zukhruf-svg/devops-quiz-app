import React from 'react'

function NextButton({ onNext, disabled }) {
  return (
    <button 
      onClick={onNext} 
      disabled={disabled}
      className={`mt-4 px-4 py-2 text-white rounded
         ${disabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600'}`
        }
    >
      Next
    </button>
  );
}

export default NextButton;
