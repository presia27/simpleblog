'use client'

import { DownloadBox } from "@/components/downloader/Downloader";
import { Editor } from "@/components/editor/Editor";
import { BlogPostWithMeta } from "@/interfaces/blogposts";
import { SavePost } from "@/utils/localStorageMan";
import Link from "next/link";
import { useState } from "react";

// for preparing the post for local storage
function postPackager(author: string, title: string, description: string, postId: number, postTime: number, data: EditorJS.OutputData): BlogPostWithMeta {
  const post: BlogPostWithMeta = {
    id: postId,
    postDate: postTime,
    author: author,
    title: title,
    description: description,
    data: data
  }
  return post;
}

export default function EditorPage() {
  const [editorData, setEditorData] = useState<EditorJS.OutputData | null>(null);

  // Page Controls
  const [toggleExport, setToggleExport] = useState<boolean>(false); // toggle export box
  const [isNew, setIsNew] = useState<boolean>(true); // Whether or not the post is new

  // form data
  const [postAuthor, setPostAuthor] = useState<string>("");
  const [postTitle, setPostTitle] = useState<string>("");
  const [postDescription, setPostDescription] = useState<string>("");
  const [postId, setPostId] = useState<number>(new Date().valueOf());

  // change this when data loading is implemented
  const [postTime, setPostTime] = useState<number>(0); // timestamp when the post is "posted"

  const handleEditorUpdate = (updates: EditorJS.OutputData) => {
    setEditorData(updates);
  }

  const handleExportButton = () => {
    setToggleExport(!toggleExport)
    if (isNew) {
      setPostTime(new Date().valueOf())
    }
  }

  const handleCreateButton = () => {
    if (editorData) {
      const time = new Date().valueOf();
      if (isNew) setPostTime(time);
      setIsNew(false);
      SavePost(postPackager(postAuthor, postTitle, postDescription, postId, time, editorData));
      console.log(`Created/updated post ${postId}`)
    }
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
        <button
          type="button"
          className={`p-2 border-2 rounded-md ${editorData ? 'border-green-700 cursor-pointer' : 'border-grey-100 text-gray-600'}`}
          disabled={editorData == null}
          onClick={handleCreateButton}>{isNew ? 'Create Post' : 'Save Post'}</button>
      </div>

      {
        toggleExport && <DownloadBox
          postData={editorData}
          author={postAuthor}
          title={postTitle}
          description={postDescription}
          postId={postId}
          postTime={postTime}
        ></DownloadBox>
      }
    </main>
  )
}