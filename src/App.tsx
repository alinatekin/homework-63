import './App.css'
import { Route, Routes } from "react-router-dom";
import Posts from "./containers/Posts.tsx";
import {AppBar, Button, Container, Toolbar} from "@mui/material";
import PostDetails from "./containers/PostDetails.tsx";
import EditPost from "./containers/EditPost.tsx";
import NewPost from "./containers/NewPost.tsx";

const App = () => {

  return (
    <>
        <AppBar position="sticky">
          <Toolbar>
            <Button color="inherit" href="/">Home</Button>
            <Button color="inherit" href="/new-post" sx={{ marginLeft: 2 }}>Add Post</Button>
          </Toolbar>
          </AppBar>
        <Container sx={{ marginTop: 3 }}>
          <Routes>
              <Route path="/" element={<Posts />} />
              <Route path="/new-post" element={<NewPost />} />
              <Route path="/posts/:id" element={<PostDetails />} />
              <Route path="/posts/:id/edit" element={<EditPost />} />
          </Routes>
        </Container>

    </>
  );
};

export default App
