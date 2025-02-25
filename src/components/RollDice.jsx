import React, { useState } from "react";
import Button from "./Button/Button";
import ShowRule from "./ShowRule";

const RollDice = ({ currDice, roleDice, resetScore }) => {
  const [rule, setRule] = useState(false);

  const showRule = () => {
    setRule((prev) => !prev);
  };

  return (
    <div className="flex flex-col items-center ">
      <div
        className="item-center flex justify-center hover:cursor-pointer mt-[20px]"
        onClick={roleDice}
      >
        <img
          src={`../../public/images/dice_${currDice}.png`}
          alt="rolling dice"
        />
      </div>
      <p className="text-2xl poppins-medium">Click on the dice</p>
      <div className="mt-5 flex flex-row gap-5">
        <Button
          text="Reset Score"
          onClick={resetScore}
          className="w-auto px-4 py-2 "
        />

        <Button
          text="Show Rule"
          ver={true}
          onClick={showRule}
          className="w-auto px-4 py-2 "
        />
      </div>
      <div>{rule ? <ShowRule /> : ""}</div>
    </div>
  );
};

export default RollDice;
