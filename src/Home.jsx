  import React from "react";
  import { useState, useEffect } from "react";
  import BlogLists from "./BlogLists";
import useFetch from "./useFetch";
import { useNavigate } from "react-router-dom";

  function Home() {
    const {data: blogs,setData: setBlogs, error, isPending} = useFetch("http://localhost:8000/blogs")
    const navigate = useNavigate();


    const handleDelete = (id)=>{

      fetch("http://localhost:8000/blogs/" + id,{
        method : 'DELETE'
      }).then(()=>{
        navigate('/')
        console.log('Blog deleted sucessfully.');
        
      })
      setBlogs(prevBlogs => prevBlogs.filter(blog => blog.id !== id));

    }


    
    
    return (
      <>
    
      <div className="flex flex-col items-center justify-center space-y-12 px-10 mt-10 ">
        {error && <div className="flex justify-center items-center mt-20 font-semibold text-xl  border border-gray-400 rounded-xl p-5 shadow-lg ">{error}</div>}
        {
        isPending && 
         <div className=" flex flex-col items-center p-10 space-y-3">
          <img className="object-cover w-full  h-50 rounded-[100px]" src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExd2tjcjI1aWQydDhvY3pia2drYWwwOWs5MDVoaDg2NTUza2tqeGFiNiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Yj2nHhbGsNQSrGyvI7/giphy.gif" alt="" />
          <p className="font-bold">Loading...</p>
          </div>
          }
        {blogs && <BlogLists blogs={blogs} title='All Blogs' handleDelete={handleDelete} />}
       {blogs && <BlogLists blogs={blogs.filter((blog)=>blog.author === 'mario')} title="Mario's Blogs" handleDelete={handleDelete} />}
      </div>
      </>
    );
  }

  export default Home;
