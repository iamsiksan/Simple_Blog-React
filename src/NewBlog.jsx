import React, { useState } from "react";
import {useNavigate} from 'react-router-dom'

function NewBlog() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [author, setAuthor] = useState("");
  const [isPending, setIsPending] = useState(false)
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const blog = {title, body, author}
    setIsPending(true)

    fetch("http://localhost:8000/blogs", {
      method : 'POST',
      headers : {"Content-Type" :  "application/json"},
      body : JSON.stringify(blog)

    })
    .then (()=>{
      setIsPending(false)
      console.log("New blog added.");
      // history.go(-1);
      navigate('/');
      
    })


    
    
  };

  return (
    <div className="min-h-screen flex items-center justify-center  p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Create a New Blog
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Blog Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Blog Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter blog title"
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              required
            />
          </div>

          {/* Blog Description */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Description
            </label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write something..."
              className="w-full p-3 border border-gray-300 rounded-xl h-32 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              required
            ></textarea>
          </div>

          {/* Author */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Written By
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Author name"
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              required
            />
          </div>

          {/* Submit Button */}
          {!isPending && <button
            type="submit"
            className="w-full py-3 bg-orange-500 text-white font-semibold rounded-xl cursor-pointer hover:bg-orange-600 transition-colors mt-3 shadow-lg"
          >
            Create Blog
          </button>}
          {isPending && <button
          disabled
            type="submit"
            className="w-full py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors mt-3 shadow-lg"
          >
           Adding Blog
          </button>}
        </form>
      </div>
    </div>
  );
}

export default NewBlog;
