import { notFound } from "next/navigation";
import ViewerClientSide from "./viewerclientside";

export default async function ViewerPage({ params }: { params: Promise<{ articleid: string }>}) {
  const { articleid } = await params;
  const articleidnum = Number(articleid);
  if (isNaN(articleidnum)) {
    notFound();
  }

  return (
    <>
      <ViewerClientSide articleid={articleidnum}></ViewerClientSide>
    </>
  );
}
