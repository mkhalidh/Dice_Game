import React, { useState } from "react";
import image from "../../public/images/dice.png";
import Button from "./Button/Button";




const StartPage = ({toggle}) => {
   

  return (
    <>
      <div className="flex mt-[200px] items-center justify-evenly mb-[55px] ">
        <div className="w-[38%]">
          <img src={image} alt="dice image" />
        </div>

        <div className="flex flex-col items-end">
          <h1 className="text-[100px] poppins-bold ">DICE GAMES </h1>
         <Button text="Play Now" onClick={toggle}></Button>
        </div>
      </div>
    </>
  );
};

export default StartPage;
