import Image from "next/image";
import React from "react";

export default async function FoodIdPage({ params }) {
  let { foodid } = await params;
  let res = await fetch(
    `https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodid}`,
  );
  let datas = await res.json();
  let food = datas.data;
  let { id, dish_name, price, image_link, cuisine } = food;

  return (
    <div className="h-screen flex items-center">
      <div className="card bg-base-100  shadow-sm  my-3 w-[80%] m-auto">
        <figure>
          <Image
            src={image_link}
            width="200"
            height="200"
            alt={dish_name}
          ></Image>
        </figure>
        <div className="card-body  text-center">
          <h2 className="card-title line-clamp-2 flex gap-3 justify-center">
            <div>{dish_name}</div>
            <div className="badge badge-secondary">NEW</div>
          </h2>
          <p>{cuisine}</p>
          <p className="font-bold text-xl">Price: {price}</p>
        </div>
      </div>
    </div>
  );
}
