import React from "react";
import article from "./article";

function articleList ({posts}) {
    return (
        <main> 
            {posts.map ((post) => (
                <article
                key = {post.id}
                title = {post.title}
                date = {post.date}
                content = {post.content}
                preview= {post.preview}
                />
            ))
                }
        </main>
            );
        }

        export default articleList;