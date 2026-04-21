import React from "react";

export default async function page({ params }) {
  let { postid } = await params;
  let res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postid}`);
  let data = await res.json();
  console.log(data);
  return (
    <div>
      <h1 className="text-center font-bold text-2xl container  m-auto capitalize my-10">
        {data.title}
      </h1>
    </div>
  );
}
