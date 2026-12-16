import { BlogPostWithMeta } from "@/interfaces/blogposts";

const LOCAL_STORAGE_ID: string = "ejBlogData";

export function GetLocalData(): BlogPostWithMeta[] | null {
  const data = localStorage.getItem(LOCAL_STORAGE_ID);
  if (data) {
    return JSON.parse(data)
  } else {
    console.log("Local blog storage not found or empty")
    return null
  }
}

export function ClearLocalData(): void {
  localStorage.removeItem(LOCAL_STORAGE_ID)
}

export function GetPost(id: number): BlogPostWithMeta {
  const data = GetLocalData();
  const post = data?.find((p) => p.id == id);

  if (post) {
    return post;
  } else {
      throw new Error(`Post ${id} not found`);
  }
}

function resortPosts(data: BlogPostWithMeta[]): BlogPostWithMeta[] {
  return data.toSorted((a, b) => b.postDate - a.postDate)
}

export function SavePost(data: BlogPostWithMeta) {
  let currentData = GetLocalData();
  if (currentData == null) {
    currentData = []
    currentData.push(data)
  } else {
    // look for existing post
    const existingIndex = currentData.findIndex((p) => p.id == data.id);
    if (existingIndex > -1) {
      currentData.splice(existingIndex, 1, data);
    } else {
      currentData.splice(1, 0, data)
    }
  }

  const newData = resortPosts(currentData);
  localStorage.setItem(LOCAL_STORAGE_ID, JSON.stringify(newData));
}

export function removePost(id: number): void {
  const data = GetLocalData();
  if (data) {
    for (let i = 0; i < data.length; i++) {
      if (data[i].id == id) {
        data.splice(i, 1);
      }
    }
    localStorage.setItem(LOCAL_STORAGE_ID, JSON.stringify(data));
  }
}
