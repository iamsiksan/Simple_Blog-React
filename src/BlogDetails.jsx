import React from "react";
import { useParams } from "react-router-dom";
import useFetch from "./useFetch";

function BlogDetails() {
  const { id } = useParams();
  const {
    data: blog,
    isPending,
    error,
  } = useFetch("http://localhost:8000/blogs/" + id);

  return (
    <div className=" flex justify-center w-full ">
      {error && (
        <div className="flex justify-center items-center  w-100 sm:w-200 mt-20 font-semibold text-xl  border border-gray-400 rounded-xl p-5 shadow-lg ">
          {error}
        </div>
      )}
      {isPending && (
        <div className=" flex flex-col items-center p-10 space-y-3">
          <img
            className="object-cover w-50  h-50 rounded-[100px]"
            src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExd2tjcjI1aWQydDhvY3pia2drYWwwOWs5MDVoaDg2NTUza2tqeGFiNiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Yj2nHhbGsNQSrGyvI7/giphy.gif"
            alt=""
          />
          <p className="font-bold">Loading...</p>
        </div>
      )}
      {blog && (
        <article className="max-w-2xl mx-auto bg-white rounded-2xl shadow-md border border-gray-100  p-6 hover:shadow-lg transition-shadow ">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 border-l-4 border-orange-500 pl-4">
            {blog.title}
          </h2>

          <p className="text-sm text-orange-500 font-medium mb-4">
            By {blog.author}
          </p>

          <p className="text-gray-700 leading-relaxed mt-10 ">{blog.body}</p>
        </article>
      )}
    </div>
  );
}

export default BlogDetails;
