/* eslint-disable react-hooks/set-state-in-effect */
'use client'

import { PostMetadata } from "@/interfaces/blogposts";
import { GetPost } from "@/utils/localStorageMan";
import dayjs from "dayjs";
import * as edjshtml from "editorjs-html"
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";

interface IViewerClient {
  articleid: number;
}

export default function ViewerClientSide({articleid}: IViewerClient) {
  const [loadError, setLoadError] = useState<string | null>(null);
  const [articleData, setArticleData] = useState<string>("");
  const [articleMeta, setArticleMeta] = useState<PostMetadata | null>(null);

  useEffect(() => {
    const parser = edjshtml.default();
    try {
      const data = GetPost(articleid);
      if (data) {
        // read metadata
        const meta: PostMetadata = {
          id: data.id,
          postDate: data.postDate,
          author: data.author,
          title: data.title,
          description: data.description
        }
        setArticleMeta(meta);
        document.title = data.title;

        if (data.data) {
          const htmldata = parser.parse(data.data);
          setArticleData(htmldata);
        } else {
          // show error in processing
          setLoadError("Unable to load data. Page data is missing.")
        }
      }
    } catch {
      notFound()
    }
    
  }, [])
  
  return (
    <main id="content" tabIndex={-1} className="contentMargins mt-8">
      <div className="mb-12">
        <h1 className="bigHeader">{articleMeta?.title}</h1>
        <div className="text-[#3b3b3b] text-[14px]">Posted {dayjs(articleMeta?.postDate).format('MMMM D, YYYY')} by {articleMeta?.author}</div>
      </div>
      <article
        className="ejclass ejview md:max-w-[60vw]"
        dangerouslySetInnerHTML={{__html: articleData}}>

      </article>
      {loadError && <div>{loadError}</div>}
    </main>
  );
}
