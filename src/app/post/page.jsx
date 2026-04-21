import Post from "@/Components/Post";
import React from "react";

export default async function PostPage() {
  let res = await fetch("https://jsonplaceholder.typicode.com/posts");
  let datas = await res.json();

  return (
    <div>
      <h1 className="font-bold text-3xl text-center  mt-7">
        My total Post: {datas.length}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3">
        {datas.map((data) => (
          <Post key={data.id} data={data} />
        ))}
      </div>
    </div>
  );
}
