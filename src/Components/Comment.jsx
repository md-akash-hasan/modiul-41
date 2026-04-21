import React, { use } from "react";

export default function Comment({ proms }) {
  let comments = use(proms);
  return (
    <div>
      <h1 className="font-bold text-3xl text-center  mt-7">
        Total Comment: {comments.length}
      </h1>
      {comments.map((comment) => (
        <h1 key={comment.id}>{comment.email}</h1>
      ))}
    </div>
  );
}
