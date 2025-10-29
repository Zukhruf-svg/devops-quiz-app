"use client"
import React, { useState } from 'react'
import questions from '@/app/data/questions.json';
import Question from '@/app/components/Question';
import Result from '@/app/components/result';
import Link from 'next/link';

function Home() {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleNext = () => {
    if (selectedAnswer === questions[currentQIndex].correctAnswer) {
      setScore(score + 1);
    }

    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  return (
    <>
    <div className='m-4 p-4 max-w-md mx-auto'>
      {!showResult ? (
        <Question
          question={questions[currentQIndex]}
          selectedAnswer={selectedAnswer}
          setSelectedAnswer={setSelectedAnswer}
          onNext={handleNext}
        />
      ) : (
        <Result score={score} total={questions.length} />
      )}
      </div>
      <div className='m-4 p-4 max-w-md mx-auto'>
        <Link href="/nextPage">anotherPage</Link>
      </div>
   
   </>   
  );
} 

export default Home;

