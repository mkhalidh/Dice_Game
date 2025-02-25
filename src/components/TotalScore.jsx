import React from 'react'

const TotalScore = ({score}) => {
  return (
    <div className="flex-col flex items-center w-[10%] leading-none poppins-medium ">
      <h1 className='text-[100px]'>{score}</h1>
      <p>Total Score</p>
    </div>  
  );
}

export default TotalScore