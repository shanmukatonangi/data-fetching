"use client"
import Blogcard from "@/components/Blogcard";
import blogs from "@/data/blogs.js"
import { useRef, useState } from "react"

export default function page(){

    let [blogsdata, setBlogsdata]=useState(blogs);

    let title=useRef("");
    let description=useRef("");
    let author=useRef("");
    let category=useRef("");

   
    return(
        <div>
           <h1 >Create a blog</h1>

           <input  type="text" placeholder="Enter Title" ref={title}/>
           <input type="text" placeholder="Enter Description" ref={description} />
              <input type="text" placeholder="Enter Author" ref={author} />
            <select ref={category}>
                <option value="">Select Category</option>
                <option value="Coding">Technology</option>
                <option value="History">History</option>
                <option value="Economics">Economics</option>
                <option value="Others">Others</option>
            </select>
            <button onClick={()=>{
                let newblog={
                    id:blogs.length+1,
                    title:title.current.value,
                    description:description.current.value,
                    author:author.current.value,
                    category:category.current.value,
                    image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29kaW5nfGVufDB8fDB8fHww&w=1000&q=80",
                    likes:0,
                    comments:0
                }
                setBlogsdata([...blogsdata, newblog]);
                console.log(blogsdata);
                
            }}>Create Blog</button>

            <hr />
            <h2>All Blogs</h2>
<div className="" style={{ maxWidth: '1200px', margin: '0 auto',display :"grid", gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
            {blogsdata.map((blog)=>{
                return  <Blogcard key={blog.id} blog={blog} />
            })}
            </div>



        </div>
    )
}