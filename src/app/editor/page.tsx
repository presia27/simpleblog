'use client'

import { Editor } from "@/components/editor/Editor";
import Link from "next/link";

export default function EditorPage() {
  return(
    <main id="content" tabIndex={-1} className="contentMargins mt-8">
      <div className="mb-6 mt-2">
        <Link href="/" className="p-2 border-blue-900 border-2 rounded-md cursor-pointer">Cancel and Return Home</Link>
      </div>
      <div className="border-neutral-200 rounded-md border-2 bg-neutral-50">
        <Editor></Editor>
      </div>
      
    </main>
  )
}