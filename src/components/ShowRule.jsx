import React from 'react'

const ShowRule = () => {
  return (
    <div className="border rounded-lg w-[800px] h-[210px] bg-[#FBF1F1] mt-[64px] mb-10 p-8">
      <h1 className=" poppins-semibold text-2xl">How to play dice game</h1>
      <div className='poppins-medium '>
        <p>Select any number</p>
        <p>Click on dice image</p>
        <p>
          after click on dice if selected number is equal to dice number you
          will get same point as dice
        </p>
        <p>if you get wrong guess then 2 point will be dedcuted </p>
      </div>
    </div>
  );
}

export default ShowRule