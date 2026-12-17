/* eslint-disable react-hooks/set-state-in-effect */
'use client'

import { notFound, useSearchParams } from "next/navigation";
import { DownloadBox } from "@/components/downloader/Downloader";
import { Editor } from "@/components/editor/Editor";
import { BlogPostWithMeta } from "@/interfaces/blogposts";
import { GetPost, removePost, SavePost } from "@/utils/localStorageMan";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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

export default function EditorClientSide() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [editorData, setEditorData] = useState<EditorJS.OutputData | null>(null);
  // if preloading a saved source, use separate hook so the editor doesn't update and reset with each change
  const [preloadData, setPreloadData] = useState<EditorJS.OutputData | null>(null);

  // Page Controls
  const [toggleExport, setToggleExport] = useState<boolean>(false); // toggle export box
  const [isNew, setIsNew] = useState<boolean>(true); // Whether or not the post is new
  const [clearSessionDataFlag, setClearSessionDataFlag] = useState<boolean>(false); // tells save function to clear session storage data on save
  const [statusMessage, setStatusMessage] = useState<string | null>();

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
      setStatusMessage('Post Saved');
      setTimeout(() => setStatusMessage(null), 3000);

      if (clearSessionDataFlag) sessionStorage.removeItem('ejSessionImportData');
    }
  }

  const handleDeleteButton = () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      removePost(postId);
      router.push('/');
    }
  }

  // Load article if an article id or session data is present
  const loadFields = (data: BlogPostWithMeta) => {
    setIsNew(false);
    setPostAuthor(data.author);
    setPostTitle(data.title);
    setPostDescription(data.description);
    setPostId(data.id);
    setPostTime(data.postDate);
    setEditorData(data.data);
    setPreloadData(data.data);
  }

  useEffect(() => {
    const articleid = searchParams.get('articleid');
    const artidnum = Number(articleid);
    const sessionImport = searchParams.get('sessionimport');
    if (articleid && !isNaN(artidnum)) {
      try {
        const data = GetPost(Number(artidnum));
        loadFields(data);
      } catch {
        notFound();
      }
    } else if (sessionImport == 'true') { // I guess we'll load either one or the other, with articleid taking precedence
      const data = sessionStorage.getItem("ejSessionImportData");
      if (data) {
        loadFields(JSON.parse(data));
        setClearSessionDataFlag(true);
      } else {
        notFound();
      }
    }

  }, []);

  return (
    <>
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
      
        {!isNew && 
          <button
            type="button"
            className="p-2 border-red-700 border-2 rounded-md cursor-pointer"
            disabled={isNew}
            onClick={handleDeleteButton}>Delete Post</button>
        }
      </div>

      {statusMessage && <div className="mt-4 mb-4">{statusMessage}</div>}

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
    </>
  );
}
