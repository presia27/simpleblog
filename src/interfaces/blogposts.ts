/**
 * id: UNIX Timestamp at time of creation (number, milliseconds)
 * postDate: UNIX Timestamp at time of post (number); use timestamp in data for last modified time
 * author: Name of author (string)
 * title: Name of post (string)
 */
export interface PostMetadata {
  id: number;
  postDate: number;
  author: string;
  title: string;
  description: string;
}

/**
 * id: UNIX Timestamp at time of creation (number, milliseconds)
 * author: Name of author (string)
 * title: Name of post (string)
 */
export interface BlogPostWithMeta extends PostMetadata {
  data: EditorJS.OutputData | null;
}
