import BlogList from "@/components/blogList/BlogList";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Blog"
}

export default function Home() {
  return (
    <main id="content" tabIndex={-1} className="contentMargins mt-8">
      <h1 className="bigHeader">Blog Home</h1>
      <Link href="/editor" className="p-2 border-blue-900 border-2 rounded-md cursor-pointer">New Post</Link>
    
      <BlogList></BlogList>
    </main>
  )
}
