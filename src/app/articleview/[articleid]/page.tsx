import { notFound } from "next/navigation";
import ViewerClientSide from "./viewerclientside";
import Link from "next/link";

export default async function ViewerPage({ params }: { params: Promise<{ articleid: string }>}) {
  const { articleid } = await params;
  const articleidnum = Number(articleid);
  if (isNaN(articleidnum)) {
    notFound();
  }

  return (
    <>
      <nav className="contentMargins mb-6 mt-6 flex flex-wrap gap-2">
        <Link href="/" className="p-2 border-blue-900 border-2 rounded-md">Return Home</Link>
        <a href={`/editor?articleid=${articleid}`} className="p-2 border-blue-900 border-2 rounded-md">Edit</a>
      </nav>
      <ViewerClientSide articleid={articleidnum}></ViewerClientSide>
    </>
  );
}
