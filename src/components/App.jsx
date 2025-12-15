import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
    //variavel que rastreeia o input do usuario
    const [note, setNote] = useState({
        title: "",
        content: "",
    });
    //variavel que guarda todas as notas do usuario
    const [notes, setNotes] = useState([]);

    console.log(notes);

    return (
        <div>
            <Header />
            <CreateArea setNote={setNote} note={note} setNotes={setNotes} />
            {notes.map((note, index) => {
                return (
                    <Note
                        key={index}
                        title={note.title}
                        content={note.content}
                        id={index}
                        setNotes={setNotes}
                    />
                );
            })}
            <Footer />
        </div>
    );
}

export default App;
