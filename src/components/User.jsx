import React from "react";
import Header from "../header";
import about from "../about";
import articleList from "../articleList";
import article from "../article";
import index from "../index";

function App (){
    const blogName = "Bernd's Blog";
    const aboutText = "This is the story of my life";
    const blogLogo = "https://plus.unsplash.com/premium_photo-1679350313212-917eb2f3b87e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyNXx8fGVufDB8fHx8fA%3D%3D"


const posts = [
    {
        id: 1,
        title: "My first post",
        date: "2024-06-01",
        content: "This is the content of my first post."},

        {
            id: 2,
            title: "My second post",
            date: "2024-06-02",
            content: "This is the content of my second post."
        }

];

return (
    <div>
        <Header blogName ={blogName} />
        <about image = {blogLogo} about = {aboutText} />
        <articleList posts = {posts} />
    </div>
);
}

export default App;