import Comment from "@/Components/Comment";
import React, { Suspense } from "react";

export default function ComentPage() {
  let proms = fetch("https://jsonplaceholder.typicode.com/comments").then(
    (res) => res.json(),
  );
  return (
    <div>
      <Suspense
        fallback={
          <h1 className="font-bold text-3xl text-center  mt-7">Loding...</h1>
        }
      >
        <Comment proms={proms} />
      </Suspense>
    </div>
  );
}
