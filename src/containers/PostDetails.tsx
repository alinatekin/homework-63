import {useEffect, useState} from 'react';
import axiosApi from "../axios-api.ts";
import {Button, Card, Typography} from "@mui/material";
import {useNavigate, useParams} from "react-router-dom";
import type {Post} from "../types";

const PostDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState<Post | null>(null);

    useEffect(() => {
        if (id) {
            axiosApi.get(`/posts/${id}.json`)
                .then(response => {
                    const fetchedPost = response.data;
                    setPost({ id, ...fetchedPost });
                })
                .catch(error => console.error("Error fetching post: ", error));
        }
    }, [id]);

    if (!post) return <Typography variant="h6">Loading...</Typography>

    const handleDelete = async () => {
        await axiosApi.delete(`/posts/${id}.json`);
        navigate('/');
    }

    const handleEdit = () => {
        navigate(`/posts/${id}/edit`);
    };

    return (
        <Card sx={{ padding: 2 }}>
            <Typography variant="body2" sx={{ marginTop: 2 }}>
                Created at: {new Date(post.createdAt).toLocaleString()}
            </Typography>
            <Typography variant="h4">{post.title}</Typography>
            <Typography variant="body1" sx={{ marginTop: 2 }}>{post.content}</Typography>
            <Button variant="contained" sx={{ marginTop: 3 }} href="/">Back to Posts</Button>
            <Button variant="contained" sx={{ marginTop: 3, marginLeft: 2 }} onClick={handleEdit}>Edit</Button>
            <Button variant="contained" sx={{ marginTop: 3, marginLeft: 2 }} onClick={handleDelete}>Delete</Button>
        </Card>
    );
};

export default PostDetails;