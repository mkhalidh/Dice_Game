import React, { useState } from "react";
import TotalScore from "./TotalScore";
import Selector from "./Selector";
import RollDice from "./RollDice";

const MainComp = () => {
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(undefined);
  const [currDice, setCurrDice] = useState(1);
  const [error, setError] = useState("");

 const resetScore = () => {
   setScore(0);
 }; 

  const roleDice = () => {
    if (!selected) {
      setError("Please select the number");
      return;
    }
    setError("");

   

    const randomNumber = generateNumber(1, 7);
    setCurrDice((prev) => randomNumber);
    setSelected(undefined);

    if (selected === randomNumber) {
      setScore((prev) => prev + randomNumber);
    } else {
      setScore((prev) => prev - 1);
    }
  };

  const generateNumber = (min, max) => {
    let x = Math.floor(Math.random() * (max - min) + min);
    // console.log(x);

    return x;
  };

  return (
    <main>
      <div className="flex items-end justify-between mt-[20px] ml-[20px] ">
        <TotalScore score={score} />
        <Selector selected={selected} setSelected={setSelected} error={error} />
      </div>
      <RollDice
        currDice={currDice}
        roleDice={roleDice}
        resetScore={resetScore}
      />
    </main>
  );
};

export default MainComp;
