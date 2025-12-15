import React from "react";

function Note(props) {
    function handleDelete() {
        props.setNotes((prev) => {
            return prev.filter((note, index) => {
                return index !== props.id;
            });
        });
    }

    return (
        <div className="note">
            <h1>{props.title}</h1>
            <p>{props.content}</p>
            <button onClick={handleDelete}>DELETE</button>
        </div>
    );
}

export default Note;
