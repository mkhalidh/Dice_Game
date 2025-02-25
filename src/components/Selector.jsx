import React from "react";


const Selector = ({
  selected, setSelected, error
}) => {


  const arr = [1, 2, 3, 4, 5, 6];
  return (
    <div className=" items-end flex flex-col mt-10">
    <p className="mr-10 text-lg poppins-semibold text-red-600 w-[10% ] ">{error}</p>
      <div className="mx-10 flex">
        {arr.map((val, i) => (
          <div
            className={`w-[72px] h-[72px] border-2 ml-5 border-black grid place-items-center poppins-thin rounded-xl  hover:cursor-pointer ${
              selected == val ? "bg-black text-white" : ""
            }`}
            key={i}
            onClick={() => setSelected(val)}
          >
            {val}
          </div>
        ))}
      </div>
      <p className="ml-5 mx-10 mt-5 poppins-black text-lg ">Selected Number</p>
    </div>
  );
};

export default Selector;
