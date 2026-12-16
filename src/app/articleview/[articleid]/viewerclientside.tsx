/* eslint-disable react-hooks/set-state-in-effect */
'use client'

import { GetPost } from "@/utils/localStorageMan";
import * as edjshtml from "editorjs-html"
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";

interface IViewerClient {
  articleid: number;
}

export default function ViewerClientSide({articleid}: IViewerClient) {
  const [loadError, setLoadError] = useState<string | null>(null);
  const [articleData, setArticleData] = useState<string>("");

  useEffect(() => {
    const parser = edjshtml.default();
    try {
      const data = GetPost(articleid);
      if (data) {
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
      <article
        className="ejclass ejview md:max-w-[60vw]"
        dangerouslySetInnerHTML={{__html: articleData}}>

      </article>
      {loadError && <div>{loadError}</div>}
    </main>
  );
}
