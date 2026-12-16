'use client'

import { PostMetadata, BlogPostWithMeta } from "@/interfaces/blogposts";

interface IDownloadProps {
  postData: EditorJS.OutputData | null;
  author: string;
  title: string;
  description: string;
  postId: number;
  postTime: number;
}

export function DownloadBox({postData, author, title, description, postId, postTime}: IDownloadProps) {
  const postInfo: PostMetadata = {
    id: postId,
    postDate: postTime,
    author: author,
    title: title,
    description: description
  }

  const postInfoFull: BlogPostWithMeta = {
    id: postInfo.id,
    postDate: postInfo.postDate,
    author: postInfo.author,
    title: postInfo.title,
    description: postInfo.description,
    data: postData
  }
  
  const postDataProcessed = JSON.stringify(postData);
  const postMetadata = JSON.stringify(postInfo);
  const postDataProcessedWithMeta = JSON.stringify(postInfoFull);

  return (
    <div className="ml-auto mr-auto bg-neutral-100 p-2 border-2 border-blue-600 rounded-md">
      <label htmlFor="codeSpace">Post data</label>
      <textarea
        id="codeSpace"
        name="codeSpace"
        spellCheck="false"
        autoCapitalize="false"
        autoComplete="false"
        className="w-full max-h-64 bg-white border border-neutral-500"
        disabled
        value={postDataProcessed}></textarea>
      
      <label htmlFor="metaSpace">Post metadata</label>
      <textarea
        id="metaSpace"
        name="metaSpace"
        spellCheck="false"
        autoCapitalize="false"
        autoComplete="false"
        className="w-full max-h-64 bg-white border border-neutral-500"
        disabled
        value={postMetadata}></textarea>

        <div className="mt-4 mb-2">
          <a
            download={`postandmeta_${postId}.json`}
            href={`data:application/octet-stream;charset=utf-8;base64,${window.btoa(postDataProcessedWithMeta)}`}
            className="p-2 bg-green-700 text-white font-bold border-green-600 border-2 rounded-md cursor-pointer"
            id="downloadLink">Download Post JSON (with metadata)</a>
          <a
            download={`post_${postId}.json`}
            href={`data:application/octet-stream;charset=utf-8;base64,${window.btoa(postDataProcessed)}`}
            className="p-2 bg-green-700 text-white font-bold border-green-600 border-2 rounded-md cursor-pointer"
            id="downloadLink">Download Post JSON (post only)</a>
          <a
            download={`metadata_${postId}.json`}
            href={`data:application/octet-stream;charset=utf-8;base64,${window.btoa(postMetadata)}`}
            className="p-2 bg-green-700 text-white font-bold border-green-600 border-2 rounded-md cursor-pointer"
            id="downloadLink">Download Post Metadata</a>
        </div>
    </div>
  )
}