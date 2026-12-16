'use client'

import { BlogPosts } from "@/interfaces/blogposts";

interface IDownloadProps {
  postData: EditorJS.OutputData | null;
  author: string;
  title: string;
  timestamp: number;
}

export function DownloadBox({postData, author, title, timestamp}: IDownloadProps) {
  const postInfo: BlogPosts = {
    timestamp: timestamp,
    author: author,
    title: title,
    data: postData
  }
  
  const postDataProcessed = JSON.stringify(postInfo)

  return (
    <div className="ml-auto mr-auto bg-neutral-100 p-2 border-2 border-blue-600 rounded-md">
      <textarea
        id="codeSpace"
        name="codeSpace"
        spellCheck="false"
        autoCapitalize="false"
        autoComplete="false"
        className="w-full max-h-64 bg-white border border-neutral-500"
        disabled
        value={postDataProcessed}></textarea>

        <div className="mt-4 mb-2">
          <a
            download="post.json"
            href={`data:application/octet-stream;charset=utf-8;base64,${window.btoa(postDataProcessed)}`}
            className="p-2 bg-green-700 text-white font-bold border-green-600 border-2 rounded-md cursor-pointer"
            id="downloadLink">Download Post JSON</a>
        </div>
    </div>
  )
}