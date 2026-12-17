'use client'

import Link from "next/link";
import Importer from "../importer/Importer";
import { useState } from "react";

export default function MainPageControls() {
  const [showImporter, setShowImporter] = useState<boolean>(false);
  return (
    <section>
      <Link href="/editor" className="p-2 border-blue-900 border-2 rounded-md">New Post</Link>
      <div className="mt-4">
        <button type="button" onClick={() => setShowImporter(!showImporter)} className="p-2 border-blue-900 border-2 rounded-md cursor-pointer">Import Article</button>
      </div>

      { showImporter &&
        <div className="mt-2 mb-2">
          <Importer></Importer>
        </div>
      }
    </section>
  );
}
