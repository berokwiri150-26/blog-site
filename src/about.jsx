import React from "react";

function about ({image, about}) {
    return (
        <aside>
            <img src= {image} alt = "blog logo" />
            <p>{about}</p>
        </aside>
    );
}
    export default about;

    