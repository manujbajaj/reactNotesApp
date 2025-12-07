import { useState } from "react";
import { useNote } from "../context/todoContext"

const NoteSearchBar=()=>{
    const[note,setNote]=useState();
    const {addNote}=useNote();

    const addNotes=(e)=>{
        e.preventDefault();
        if(!note) return;

        addNote({note:note});
        setNote("");
    }

    return(
        <>
            <form className="flex w-full justify-around " onSubmit={(e)=>addNotes(e)}>
                <input value={note} className="w-150 max-w-full outline-1 rounded-xl"  onChange={(e)=>setNote(e.target.value)} type="text" />
                <button className="bg-gray-300 p-1 w-15 rounded-md" type="submit">Add</button>
            </form>
        </>
    )
}

export default NoteSearchBar