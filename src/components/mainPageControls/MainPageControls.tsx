'use client'

import Link from "next/link";
import Importer from "../importer/Importer";
import { useState } from "react";

export default function MainPageControls() {
  const [showImporter, setShowImporter] = useState<boolean>(false);
  const [showDownloadLink, setShowDownloadLink] = useState<boolean>(false);

  const handleRemoveAllPosts = () => {
    if (window.confirm("Are you sure you want to remove ALL posts? Unless you have a backup, this action is irreversible. Proceed?")) {
      localStorage.removeItem('ejBlogData');
      window.location.reload();
    }
  }

  return (
    <section>
      <Link href="/editor" className="p-2 border-blue-900 border-2 rounded-md">New Post</Link>
      <div className="mt-4">
        <button type="button" onClick={() => setShowImporter(!showImporter)} className="p-2 border-blue-900 border-2 rounded-md cursor-pointer">Import Data</button>
        <button type="button" onClick={() => setShowDownloadLink(!showDownloadLink)}  className="p-2 border-blue-900 border-2 rounded-md cursor-pointer">Export blog data</button>
        <button type="button" onClick={handleRemoveAllPosts}  className="p-2 border-red-600 border-2 rounded-md cursor-pointer">Remove all posts</button>
      </div>

      { showImporter &&
        <div className="mt-2 mb-2">
          <Importer></Importer>
        </div>
      }
      {
        showDownloadLink &&
        <div className="mt-4 mb-2 border border-gray-300 p-4">
          <a
            download={`blogdata_${new Date().valueOf()}.json`}
            href={`data:application/octet-stream;charset=utf-8;base64,${window.btoa(localStorage.getItem('ejBlogData') ?? '')}`}
            className="p-2 bg-green-700 text-white font-bold border-green-600 border-2 rounded-md cursor-pointer"
            id="downloadLink">Download data</a>
        </div>
      }
    </section>
  );
}
