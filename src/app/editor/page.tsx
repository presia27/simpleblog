'use client'

import { DownloadBox } from "@/components/downloader/Downloader";
import { Editor } from "@/components/editor/Editor";
import Link from "next/link";
import { useRef, useState } from "react";

export default function EditorPage() {
  const [editorData, setEditorData] = useState<EditorJS.OutputData | null>(null);

  const [toggleExport, setToggleExport] = useState<boolean>(false);

  const [postAuthor, setPostAuthor] = useState<string>("");
  const [postTitle, setPostTitle] = useState<string>("");
  const [postTimestamp, setPostTimestamp] = useState<number>(new Date().valueOf());

  const handleEditorUpdate = (updates: EditorJS.OutputData) => {
    setEditorData(updates);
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
      </div>

      <div className="border-neutral-200 rounded-md border-2 bg-neutral-50">
        <Editor saveHandler={handleEditorUpdate}></Editor>
      </div>
      <div className="mt-2 mb-2">
        <button
          type="button"
          className="p-2 border-green-700 border-2 rounded-md cursor-pointer"
          onClick={() => {setToggleExport(!toggleExport)}}>Export Post</button>
      </div>

      {
        toggleExport && <DownloadBox
          postData={editorData}
          author={postAuthor}
          title={postTitle}
          timestamp={postTimestamp}
        ></DownloadBox>
      }
    </main>
  )
}