
import blogs from "@/data/blogs";

export default async function page({params}){
    const {id}=await params;
    console.log(params);
    const blog=await blogs.find((blog)=>blog.id==id);
    console.log(blog);
    console.log("hello");

    return(
        <div className="max-w-4xl mx-auto p-4">
            <img src={blog.image} alt={blog.title} className="w-full h-auto rounded-lg mb-4" />
            <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
            <p className="text-gray-600 mb-4">By {blog.author}</p>
            <p className="text-gray-800">{blog.description}</p>
            <button className="text-white border rounded mt-4">{blog.likes} Likes</button>
            <button className="text-white border rounded ml-2 mt-4">{blog.comments} Comments</button>
           
        </div>
    )
}