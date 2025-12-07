import { useState,useEffect } from 'react'
import { ContextProvider,useNote,noteContext } from './context/todoContext'
import NoteSearchBar from './components/noteSearchBar';
import Note from './components/note';

function App() {
  const[notes,setNotes]=useState([]);

  const addNote=(note)=>{
    setNotes((n)=>[{id:Date.now(),isNoteEditable:false,...note},...n]);
  }
  const updateNotes=(id,note)=>{
    setNotes((prev)=>prev.map((prevNote)=>prevNote.id===id?note:prevNote));
  }
  const deleteNote=(id)=>{
    setNotes((prev)=>prev.filter((prevNote)=>prevNote.id!==id));
  }
  
  useEffect(()=>{
    const nts=(JSON.parse(localStorage.getItem("notes")))
    
    if(nts){
      setNotes(nts);
      console.log("applied")
    }
  } ,[])

  useEffect(()=>{
    (localStorage.setItem("notes",JSON.stringify(notes)))
    console.log("saved")
  },[notes])
  
  


  return (
    <ContextProvider value={{notes,addNote,updateNotes,deleteNote}} >
      <div className="bg-gray-500 h-screen flex justify-center items-center flex-col ">
        <div className=" flex bg-white p-2.5 rounded-xl outline-0 w-screen">
          <NoteSearchBar/>
        </div>
        <div className="flex  flex-row gap-1">
          <div className=''>
          {notes.map((note)=>(
            <div className='' key={note.id}>
                <Note  note={note}/>
            </div>
          ))}
          </div>
        </div>
      </div>
    </ContextProvider>
  )
}

export default App
