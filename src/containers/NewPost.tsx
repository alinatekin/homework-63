import {useState} from "react";
import type {PostForm} from "../types";
import {useNavigate} from "react-router-dom";
import {Button, TextField, Typography} from "@mui/material";
import axiosApi from "../axios-api.ts";

const NewPost = () => {
    const [post, setPost] = useState<PostForm>({ title: '', content: '', createdAt: new Date().toISOString() });
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPost({...post, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await axiosApi.post('/posts.json', post);
        navigate('/');
    };

    return (
        <div>
            <Typography variant="h4" gutterBottom>Add New Post</Typography>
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

export default NewPost;