import { Link } from "react-router-dom";

function BlogLists({ blogs, title , handleDelete}) {
  
  return (
    <div className="space-y-6">
      {/* Title */}
      <h2 className="text-2xl font-semibold">
        {title}
      </h2>

      {/* Blog cards */}
      <div className="grid grid-col-1 sm:grid-cols-2 md:grid-cols-3  gap-6 items-stretch">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="w-full flex flex-col h-full sm:w-72 p-6 space-y-5 rounded-lg shadow-xl"
          >
            <h3 className="font-bold text-2xl text-orange-500 line-clamp-2">
              {blog.title}
            </h3>

            <div className="flex flex-col mt-auto">
              <p className="text-sm text-gray-600 line-clamp-3">
               {blog.body}
            </p>
            <p className="text-sm text-gray-400">
              Written by: {blog.author}
            </p>
            </div>

            <div className="flex  gap-3 flex-wrap sm:flex-row justify-between mx-2  mt-auto">

              <Link to={`/blogs/${blog.id}`} >
            <button className=" bg-orange-500 text-white px-3 py-2 rounded-xl cursor-pointer">
              Read More
            </button>
              </Link>
              

            <button onClick={()=> handleDelete(blog.id) } className=" bg-slate-500  text-white px-3 py-2 rounded-xl cursor-pointer">
              Delete
            </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogLists