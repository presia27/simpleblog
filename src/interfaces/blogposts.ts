/**
 * timestamp: UNIX Timestamp (number, milliseconds)
 * author: Name of author (string)
 * title: Name of post (string)
 */
export interface BlogPosts {
  timestamp: number;
  author: string;
  title: string;
  data: EditorJS.OutputData | null;
}
