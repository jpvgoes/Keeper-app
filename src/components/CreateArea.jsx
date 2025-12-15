import React from "react";

function CreateArea({ setNote, note, setNotes }) {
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
                <button type="submit" onClick={handleNote}>
                    Add
                </button>
            </form>
        </div>
    );
}

export default CreateArea;
