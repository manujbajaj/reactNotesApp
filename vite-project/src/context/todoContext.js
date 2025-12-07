import { useContext } from "react";
import { createContext } from "react";

export const noteContext=createContext({
    notes:[],
    addNote:(note)=>{},
    deleteNote:(id)=>{},
    updateNote:(id,note)=>{}
});

export const ContextProvider=noteContext.Provider;

export function useNote(){
    return useContext(noteContext);
}


