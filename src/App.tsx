import './App.css'
import { Route, Routes } from "react-router-dom";
import Posts from "./containers/Posts.tsx";
import {AppBar, Button, Container, Toolbar} from "@mui/material";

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
          </Routes>
        </Container>

    </>
  );
};

export default App
