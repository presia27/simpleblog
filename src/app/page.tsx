import BlogList from "@/components/blogList/BlogList";
import Importer from "@/components/importer/Importer";
import MainPageControls from "@/components/mainPageControls/MainPageControls";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Blog"
}

export default function Home() {
  return (
    <main id="content" tabIndex={-1} className="contentMargins mt-8">
      <h1 className="bigHeader">Blog Home</h1>
      
      <MainPageControls></MainPageControls>

      <BlogList></BlogList>
    </main>
  )
}
