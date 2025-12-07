import { useState } from "react";
import { useNote } from "../context/todoContext";

const Note=({note})=>{

    const {updateNote,deleteNote}=useNote();
    const[n,setNote]=useState(note.note);
    const[noteEdit,setNoteEdit]=useState(note.isNoteEditable);

    const noteEditFunction=()=>{
        setNoteEdit((oldNote)=>!oldNote);
    }
    
   


    return(
        <div className="bg-blue-300 p-4 m-8 rounded-3xl">
            <div className="note">
                <input type="text" className="bg-white p-2 rounded-xl mb-4" value={n} readOnly={!noteEdit} onChange={(e)=>setNote(e.target.value)}/>
            </div>
            <div className="flex justify-around font-bold text-tran text-xl ">
                <div className="bg-amber-100 p-2 rounded-xl pl-3 pr-3">
                    <button className="capitalize" onClick={noteEditFunction} >{noteEdit===false? "Edit" : "Save"}</button>
                </div>
                <div className="bg-amber-100 p-2 rounded-xl">
                    <button className="capitalize" onClick={() => deleteNote(note.id)}>delete</button>
                </div>
            </div>
        </div>
    )
}

export default Note;