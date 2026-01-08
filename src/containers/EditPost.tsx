import React, {useEffect, useState} from 'react';
import axiosApi from "../axios-api.ts";
import {Button, TextField, Typography} from "@mui/material";
import {useNavigate, useParams} from "react-router-dom";
import type {PostForm} from "../types";

const EditPost = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState<PostForm | null>(null);

    useEffect(() => {
        if (id) {
            axiosApi.get(`/posts/${id}.json`)
                .then(response => {
                    const fetchedPosts = response.data;
                    setPost(fetchedPosts);
                })
                .catch(error => console.error("Error fetching post", error));
        }
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPost(prevState => prevState ? { ...prevState, [e.target.name]: e.target.value } : null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (post) {
            await axiosApi.put(`/posts/${id}.json`, post);
            navigate(`/posts/${id}`);
        }
    };

    if (!post) return <Typography variant="h6">Loading...</Typography>;

    return (
        <div>
            <Typography variant="h4" gutterBottom>Edit Post</Typography>
            <form onSubmit={handleSubmit}>
                <TextField
                    name="title"
                    label="Title"
                    variant="outlined"
                    fullWidth
                    value={post.title}
                    onChange={handleChange}
                    required
                    sx={{ marginBottom: 2 }}
                    />
                <TextField
                name="content"
                label="Content"
                variant="outlined"
                fullWidth
                value={post.content}
                onChange={handleChange}
                required
                multiline
                rows={4}
                sx={{ marginBottom: 2 }}
                />
                <Button type="submit" variant="contained">Save</Button>
            </form>
        </div>
    );
};

export default EditPost;