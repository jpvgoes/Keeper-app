import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Fab } from "@mui/material";
import { Zoom } from "@mui/material";

function CreateArea({ setNote, note, setNotes }) {
    const [clicked, setClicked] = useState(false);

    function handleChange(e) {
        const tagName = e.target.name;
        const tagValue = e.target.value;
        setNote((prev) => {
            return {
                ...prev,
                [tagName]: tagValue,
            };
        });
    }

    function handleNote(e) {
        e.preventDefault();

        setNote({
            title: "",
            content: "",
        });

        setNotes((prev) => {
            return [...prev, note];
        });
    }

    return (
        <div>
            {!clicked ? (
                <form onClick={() => setClicked((prev) => !prev)}>
                    <input
                        name="title"
                        placeholder="Take a note..."
                        onChange={handleChange}
                        value={note.title} //controlled components
                    />
                </form>
            ) : (
                <form>
                    <input
                        name="title"
                        placeholder="Title"
                        onChange={handleChange}
                        value={note.title} //controlled components
                    />
                    <textarea
                        name="content"
                        placeholder="Take a note..."
                        rows="3"
                        onChange={handleChange}
                        value={note.content} //controlled components
                    />
                    <Zoom in={true}>
                        <Fab type="submit" onClick={handleNote}>
                            <AddIcon />
                        </Fab>
                    </Zoom>
                </form>
            )}
        </div>
    );
}

export default CreateArea;
