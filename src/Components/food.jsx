import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Foodpage({ food }) {
  let { id, dish_name, price, cuisine, image_link } = food;
  return (
    <div>
      <div className="card bg-base-100  shadow-sm h-115 my-3">
        <figure>
          <Image
            src={image_link}
            width="200"
            height="200"
            alt={dish_name}
          ></Image>
        </figure>
        <div className="card-body ">
          <h2 className="card-title line-clamp-2 flex gap-3">
            <div>{dish_name}</div>
            <div className="badge badge-secondary">NEW</div>
          </h2>
          <p>{cuisine}</p>
          <p className="font-bold text-xl">Price: {price}</p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">Buy Now</button>
            <Link href={`/food/${id}`} className="btn btn-error text-white">
              Show Detels
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
