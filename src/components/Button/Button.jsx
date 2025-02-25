import React from "react";

const Button = ({ text, onClick, ver }) => {
  return (
    <button
      className={`px-[50px] py-[8px] rounded-md mr-2 w-auto border-black border-2 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 ${
        ver
          ? "bg-white text-black hover:text-white hover:bg-black"
          : "bg-black text-white hover:text-black hover:bg-white"
      }`}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default Button;
