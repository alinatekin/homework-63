import {useEffect, useState} from 'react';
import axiosApi from "../axios-api.ts";
import {Button, Card, CircularProgress, Typography} from "@mui/material";
import {Outlet, useNavigate, useParams} from "react-router-dom";
import type {Post} from "../types";

const PostDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (id) {
            setLoading(true);
            axiosApi.get(`/posts/${id}.json`)
                .then(response => {
                    const fetchedPost = response.data;
                    setPost({ id, ...fetchedPost });
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error fetching post: ", error);
                    setLoading(false);
                });
        }
    }, [id]);

    if (loading) {
        return <CircularProgress />;
    }

    if (!post) return <Typography variant="h6">Post not found...</Typography>

    const handleDelete = async () => {
        setIsDeleting(true);
        await axiosApi.delete(`/posts/${id}.json`);
        setIsDeleting(false);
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
            <Button variant="contained" sx={{ marginTop: 3, marginLeft: 2 }} onClick={handleDelete} disabled={isDeleting} loading={isDeleting}>{isDeleting ? "Deleting..." : "Delete"}</Button>

            <Outlet />
        </Card>
    );
};

export default PostDetails;