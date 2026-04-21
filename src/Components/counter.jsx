"use client";
import { useState } from "react";

export default function Counter() {
  let [count, setcoutn] = useState(0);
  return (
    <div className=" flex justify-center items-center flex-col m-auto space-y-3">
      <h1 className="font-bold text-2xl">Defould Count: {count} </h1>
      <button className="btn" onClick={() => setcoutn(count + 1)}>
        Click Here
      </button>
    </div>
  );
}
