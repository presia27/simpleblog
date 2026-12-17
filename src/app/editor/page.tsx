import Link from "next/link";
import EditorClientSide from "./editorclientside";
import { Suspense } from "react";

export default function EditorPage() {
  return(
    <main id="content" tabIndex={-1} className="contentMargins mt-8">
      <div className="mb-6 mt-2">
        <Link href="/" className="p-2 border-blue-900 border-2 rounded-md cursor-pointer">Cancel and Return Home</Link>
      </div>

      <Suspense>
        <EditorClientSide></EditorClientSide>
      </Suspense>
    </main>
  )
}