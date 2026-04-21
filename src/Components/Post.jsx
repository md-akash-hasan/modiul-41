import Link from "next/link";
import React from "react";

export default function Post({ data }) {
  console.log(data);
  return (
    <div className="m-5  p-5 border rounded-2xl text-center space-y-3 flex flex-col">
      <h1>User: {data.userId}</h1>
      <h1>Id: {data.id}</h1>
      <h1 className="font-bold text-left text-xl">Title: {data.title}</h1>
      <h1 className="text-left flex-1"> {data.body}</h1>
      <Link
        href={`/post/${data.id}`}
        className="btn btn-accent text-white font-bold"
      >
        Information
      </Link>
    </div>
  );
}
