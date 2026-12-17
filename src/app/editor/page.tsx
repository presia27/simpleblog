/* eslint-disable react-hooks/set-state-in-effect */
'use client'

import { notFound, useSearchParams } from "next/navigation";
import { DownloadBox } from "@/components/downloader/Downloader";
import { Editor } from "@/components/editor/Editor";
import { BlogPostWithMeta } from "@/interfaces/blogposts";
import { GetPost, SavePost } from "@/utils/localStorageMan";
import Link from "next/link";
import { useEffect, useState } from "react";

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
  const searchParams = useSearchParams();
  const [editorData, setEditorData] = useState<EditorJS.OutputData | null>(null);
  // if preloading a saved source, use separate hook so the editor doesn't update and reset with each change
  const [preloadData, setPreloadData] = useState<EditorJS.OutputData | null>(null);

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
      let time;
      if (isNew) {
        time = new Date().valueOf();
        setPostTime(time);
      }  else {
        time = postTime; // if the post is not new, use the existing timestamp
      }
      setIsNew(false);
      SavePost(postPackager(postAuthor, postTitle, postDescription, postId, time, editorData));
      console.log(`Created/updated post ${postId}`)
    }
  }

  // Load article if an article id is present
  useEffect(() => {
    const articleid = searchParams.get('articleid');
    const artidnum = Number(articleid);
    if (articleid && !isNaN(artidnum)) {
      try {
        const data = GetPost(Number(artidnum));
        setIsNew(false);
        setPostAuthor(data.author);
        setPostTitle(data.title);
        setPostDescription(data.description);
        setPostId(data.id);
        setPostTime(data.postDate);
        setEditorData(data.data);
        setPreloadData(data.data);
      } catch {
        notFound();
      }
    }
  }, [])

  return(
    <main id="content" tabIndex={-1} className="contentMargins mt-8">
      <div className="mb-6 mt-2">
        <Link href="/" className="p-2 border-blue-900 border-2 rounded-md cursor-pointer">Cancel and Return Home</Link>
      </div>

      <div className="mb-2 mt-2 flex flex-col gap-1">
        <div>
          <label htmlFor="author">Author: </label>
          <input 
            type="text" 
            id="txtAuthor" 
            name="author" 
            value={postAuthor}
            onChange={(e) => setPostAuthor(e.target.value)}
            className="border border-gray-400 rounded-sm w-full" />
        </div>
        <div>
          <label htmlFor="title">Title: </label>
          <input 
            type="text" 
            id="txtTitle" 
            name="title" 
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            className="border border-gray-400 rounded-sm w-full" />
        </div>
        <div className="w-full">
          <label htmlFor="description">Description: </label>
          <textarea 
            id="txtDescription" 
            name="description" 
            value={postDescription}
            onChange={(e) => setPostDescription(e.target.value)}
            className="border border-gray-400 rounded-sm w-full" />
        </div>
      </div>

      <div className="border-gray-400 rounded-md border bg-neutral-50">
        <Editor savedDataSource={preloadData} saveHandler={handleEditorUpdate}></Editor>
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