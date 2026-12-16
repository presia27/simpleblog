'use client'

import { DownloadBox } from "@/components/downloader/Downloader";
import { Editor } from "@/components/editor/Editor";
import Link from "next/link";
import { useRef, useState } from "react";

export default function EditorPage() {
  const [editorData, setEditorData] = useState<EditorJS.OutputData | null>(null);

  const [toggleExport, setToggleExport] = useState<boolean>(false); // toggle export box
  const [toggleTime, setToggleTime] = useState<number>(0); // timestamp when toggled

  const [postAuthor, setPostAuthor] = useState<string>("");
  const [postTitle, setPostTitle] = useState<string>("");
  const [postDescription, setPostDescription] = useState<string>("");
  const [postId, setPostId] = useState<number>(new Date().valueOf());

  const handleEditorUpdate = (updates: EditorJS.OutputData) => {
    setEditorData(updates);
  }

  const handleExportButton = () => {
    setToggleExport(!toggleExport)
    setToggleTime(new Date().valueOf())
  }

  return(
    <main id="content" tabIndex={-1} className="contentMargins mt-8">
      <div className="mb-6 mt-2">
        <Link href="/" className="p-2 border-blue-900 border-2 rounded-md cursor-pointer">Cancel and Return Home</Link>
      </div>

      <div className="mb-2 mt-2 flex gap-4">
        <div>
          <label htmlFor="author">Author: </label>
          <input 
            type="text" 
            id="txtAuthor" 
            name="author" 
            onChange={(e) => setPostAuthor(e.target.value)}
            className="border border-gray-600" />
        </div>
        <div>
          <label htmlFor="title">Title: </label>
          <input 
            type="text" 
            id="txtTitle" 
            name="title" 
            onChange={(e) => setPostTitle(e.target.value)}
            className="border border-gray-600" />
        </div>
        <div>
          <label htmlFor="description">Description: </label>
          <input 
            type="text" 
            id="txtDescription" 
            name="description" 
            onChange={(e) => setPostDescription(e.target.value)}
            className="border border-gray-600" />
        </div>
      </div>

      <div className="border-neutral-200 rounded-md border-2 bg-neutral-50">
        <Editor saveHandler={handleEditorUpdate}></Editor>
      </div>
      <div className="mt-2 mb-2">
        <button
          type="button"
          className="p-2 border-green-700 border-2 rounded-md cursor-pointer"
          onClick={handleExportButton}>Export Post</button>
      </div>

      {
        toggleExport && <DownloadBox
          postData={editorData}
          author={postAuthor}
          title={postTitle}
          description={postDescription}
          postId={postId}
          postTime={toggleTime}
        ></DownloadBox>
      }
    </main>
  )
}