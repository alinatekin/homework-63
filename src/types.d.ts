export interface PostForm {
    title: string;
    content: string;
    createdAt: string;
}

export interface Post extends PostForm {
    id: string;
}

export interface PostListResponse {
    [id: string]: PostForm;
}