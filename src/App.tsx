import './App.css'
import { Route, Routes } from "react-router-dom";
import Posts from "./containers/Posts.tsx";
import {AppBar, Button, Container, Toolbar} from "@mui/material";
import PostDetails from "./containers/PostDetails.tsx";
import EditPost from "./containers/EditPost.tsx";
import NewPost from "./containers/NewPost.tsx";
import Contacts from "./containers/Contacts.tsx";
import About from "./containers/About.tsx";

const App = () => {

  return (
    <>
        <AppBar position="sticky">
          <Toolbar>
              <Button color="inherit" href="/">Home</Button>
              <Button color="inherit" href="/new-post" sx={{ marginLeft: 2 }}>Add Post</Button>
              <Button color="inherit" href="/about" sx={{ marginLeft: 2 }}>About</Button>
              <Button color="inherit" href="/contacts" sx={{ marginLeft: 2 }}>Contacts</Button>
          </Toolbar>
          </AppBar>
        <Container sx={{ marginTop: 3 }}>
          <Routes>
              <Route path="/" element={<Posts />} />
              <Route path="/new-post" element={<NewPost />} />
              <Route path="/posts/:id" element={<PostDetails />}>
                  <Route path="edit" element={<EditPost />} />
              </Route>
              <Route path="/about" element={<About />} />
              <Route path="/contacts" element={<Contacts />} />
          </Routes>
        </Container>

    </>
  );
};

export default App
