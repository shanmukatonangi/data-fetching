import Link from "next/link"

const Blogcard = ({ blog }) => {
  return (
    
        <div className="border rounded-lg p-4 shadow-md">
        <img src={blog.image} alt={blog.title} />
        <h2 className="text-xl font-bold mt-2">{blog.title}</h2>
        <p className="text-gray-600 mt-2">{blog.author}</p>
        <p className="text-white mt-4">{blog.description}</p>
        <button className="text-white border rounded">{blog.likes} Likes</button>
        <button className="text-white border rounded ml-2">{blog.comments} Comments</button>
        <Link href={`/blogs/${blog.id}`} className="text-blue-500 mt-4 block">Read More</Link>
        
    </div>
   
  )
}

export default Blogcard
