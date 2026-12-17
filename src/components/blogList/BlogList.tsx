'use client'

import { BlogPostWithMeta } from "@/interfaces/blogposts";
import { GetLocalData } from "@/utils/localStorageMan";
import dayjs from "dayjs";
import { useEffect, useState } from "react";

export default function BlogList() {
  const [blogData, setBlogData] = useState<BlogPostWithMeta[] | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBlogData(GetLocalData())
  }, [])

  return (
    <section className="mt-6">
      {(blogData && blogData.length > 0) ? blogData.map(post => (
        <div key={post.id} className="mb-12 md:mb-6 min-h-16">
          <a href={`/articleview/${post.id}`} className="hover:underline">
            <h3 className="bigHeader2">{post.title}</h3>
          </a>
          <div className="text-[#3b3b3b] text-[14px]">{dayjs(post.postDate).format('MMMM D, YYYY')} by {post.author}</div>
          <div>{post.description}</div>
        </div>
      )) : <section className="text-[#3b3b3b]">There are no posts here...</section>}
    </section>
  )
}
