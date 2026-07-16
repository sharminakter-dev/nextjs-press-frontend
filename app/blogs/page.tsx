import React from 'react'
import { json } from 'stream/consumers'
import MYServerComonent from '../ui/MYServerComponent';
import { getBlogs } from '../service/getBlogs';
import { cacheLife, cacheTag } from 'next/cache';

const BlogsPage = async() => {

    "use cache"
    cacheLife("hours");
    cacheTag("posts")

    const blogs = await getBlogs();

    console.log(blogs);

  return (
    <div>
      Blogs Page
      
      {blogs.map((blog: any)=>(
        <div key={blog.id}>
          <h2> {blog.title} </h2>
          <p>{blog.body} </p>
        </div>
      ))}

      <MYServerComonent/>
    </div>

  )
}

export default BlogsPage