import React from "react";
import { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);

  function handlerAddCounter() {
    setCounter(counter + 1);
  }

  function handlerSubCounter() {
    setCounter(counter - 1);
  }

  return (
    <div>
      <div className="flex h-full bg-amber-200 w-full p-4 flex-row gap-10 text-xl font-bold">
        <h1>Home Page</h1>
        <h1>About Page</h1>
        <h1>Contact Us</h1>
      </div>

      <div className="flex flex-col items-center m-10">
        <p> Click on below Buttons to change counter</p>
        <p className="text-7xl m-10">{counter}</p>

        <div className="flex flex-row gap-6 mt-10">
          <button
            className="bg-amber-700 text-amber-50 h-6 w-30 rounded-2xl active:scale-95"
            onClick={handlerAddCounter}
          >
            Add Counter
          </button>
          <button
            className="bg-amber-700 text-amber-50 h-6 w-30 rounded-2xl active:scale-95"
            onClick={handlerSubCounter}
          >
            Sub Counter
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
