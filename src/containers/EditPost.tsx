import React, {useEffect, useState} from 'react';
import axiosApi from "../axios-api.ts";
import {Button, TextField, Typography} from "@mui/material";
import {useNavigate, useParams} from "react-router-dom";
import type {PostForm} from "../types";

const EditPost = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState<PostForm | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (id) {
            axiosApi.get(`/posts/${id}.json`)
                .then(response => {
                    const fetchedPosts = response.data;
                    setPost(fetchedPosts);
                })
                .catch(error => {
                    console.error("Error fetching post", error);
                });
        }
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (post) {
            setPost({ ...post, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (post) {
            setIsSaving(true);
            await axiosApi.put(`/posts/${id}.json`, post);
            setIsSaving(false);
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
                <Button
                    type="submit"
                    variant="contained"
                    loading={isSaving}
                    disabled={isSaving}
                >
                    {isSaving ? "Saving..." : "Save"}
                </Button>
            </form>
        </div>
    );
};

export default EditPost;