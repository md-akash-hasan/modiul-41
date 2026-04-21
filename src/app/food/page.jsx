import Foodpage from "@/Components/food";
import React from "react";

export default async function page() {
  let res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods");
  let datas = await res.json();
  let foods = datas.data;

  return (
    <div>
      <h1 className=" text-center font-bold text-xl my-3 ">
        Total Food: {foods.length}
      </h1>
      <div className="grid-cols-1 md:grid-cols-3 grid gap-4 container m-auto">
        {foods.map((food) => (
          <Foodpage key={food.id} food={food}></Foodpage>
        ))}
      </div>
    </div>
  );
}
