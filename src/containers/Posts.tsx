import {useEffect, useState} from "react";
import axiosApi from "../axios-api.ts";
import type {Post} from "../types";
import {Button, Card, Typography} from "@mui/material";
import { Link } from "react-router-dom";

const Posts = () => {
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        axiosApi.get('/posts.json')
            .then(response => {
                const fetchedPosts = response.data;
                const postArray: Post [] = Object.keys(fetchedPosts).map(id => ({
                    id,
                    ...fetchedPosts[id]
                }));
                setPosts(postArray);
            })
            .catch(error => console.error("Error fetching posts:", error));
    }, []);

    return (
        <div>
            <Typography variant="h4" gutterBottom>My Blog</Typography>
            {posts.map(post => (
                <Card key={post.id} sx={{ marginBottom: 2, padding: 2 }}>
                    <Typography variant="h6">{post.title}</Typography>
                    <Typography variant="body2">{post.content.slice(0, 100)}...</Typography>
                    <Link to={`/posts/${post.id}`}>
                        <Button variant="contained" sx={{ marginTop: 1 }}>Read More</Button>
                    </Link>
                </Card>
            ))}
        </div>
    );
};

export default Posts;