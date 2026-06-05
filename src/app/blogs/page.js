"use client"
import blogs from "@/data/blogs.js"
import Blogcard from "@/components/Blogcard"
import { useRef, useState } from "react"

export default function page() {
    let search=useRef("");

     let [blogsdata, setBlogsdata]=useState(blogs);
  return (
    <div>
      <h1>Blogs Page</h1>


      <input type="text" placeholder="Search Blogs" ref={search} onChange={()=>setBlogsdata(blogs)} />
        <button onClick={()=>{
            let filteredblogs=blogsdata.filter((blog)=>{
                return blog.title.toLowerCase().includes(search.current.value.toLowerCase()) || blog.description.toLowerCase().includes(search.current.value.toLowerCase()) || blog.author.toLowerCase().includes(search.current.value.toLowerCase()) || blog.category.toLowerCase().includes(search.current.value.toLowerCase());
            });
            setBlogsdata(filteredblogs);
            search.current.value="";
            
        }}>Search</button>




        <div className="" style={{ maxWidth: '1200px', margin: '0 auto',display :"grid", gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
        {blogsdata.map((blog)=>{
            return  <Blogcard key={blog.id} blog={blog} />
        })}
        </div>
    </div>
  )
}