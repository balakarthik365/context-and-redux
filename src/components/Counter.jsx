import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
  decrementByAmount,
} from "../store/counterSlice";
const Counter = () => {
  const count = useSelector((state) => state.counter.value);
  const [value, setValue] = useState(0);
  const dispatch = useDispatch();
  return (
    <>
      <div className="w-[450px] mx-auto mt-20 text-center border border-neutral-400 rounded-lg px-3 py-10">
        <div className="font-semibold text-xl">
          This is a counter and current value is:{" "}
          <span className="text-blue-800 font-bold">{count}</span>
        </div>
        <div className="text-center">
          <input
            type="text"
            placeholder="value to increment"
            className="text-center p-2 my-3 rounded-lg border border-neutral-200 focus:outline-none"
            onChange={(e) => setValue(Number(e.target.value))}
          />
        </div>
        <p className="text-sm text-neutral-600">
          By default value increments by 1
        </p>
        <div className="flex items-center justify-center gap-4 mt-5">
          <button
            onClick={() => {
              value !== 0
                ? dispatch(incrementByAmount(value))
                : dispatch(increment());
            }}
            className="p-2 px-4 border text-sm font-semibold border-neutral-400 rounded-lg hover:cursor-pointer hover:bg-neutral-200"
          >
            Increment
          </button>
          <button
            onClick={() => {
              value !== 0
                ? dispatch(decrementByAmount(value))
                : dispatch(decrement());
            }}
            className="p-2 px-4 border text-sm font-semibold border-neutral-400 rounded-lg hover:cursor-pointer hover:bg-neutral-200"
          >
            Decrement
          </button>
        </div>
      </div>
    </>
  );
};

export default Counter;
