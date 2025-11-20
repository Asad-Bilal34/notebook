import NoteContext from "./noteContext";
import { useState } from "react";

const NoteState = (props) => {
  const host = "http://localhost:5000"
  const notesinitial = [];
  const [notes, setNotes] = useState(notesinitial)

  // Get All notes 
  const getnote = async ()=>{
    const response = await fetch(`${host}/api/notes/fetchnotes`,{method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': localStorage.getItem("token")

      }
    });
    const json = await response.json()
    console.log(json);
    if(Array.isArray(json)){
      setNotes(json)
    }else{
      setNotes([]);

    }
    
  }

  // add a Note
  const addnote = async (title,description,tag)=>{
    const response = await fetch(`${host}/api/notes/addnote`,{method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': localStorage.getItem("token")

      },
      body: JSON.stringify({title, description, tag})
    });
    const note = await response.json();
    setNotes(notes.concat(note))
  }
  // delete a Note
  const deletenote = async (id)=>{
    const response = await fetch(`${host}/api/notes/deletenote/${id}`,{method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': localStorage.getItem("token")

      }
    });
    const json = response.json();
    console.log(json)
    console.log("deleted note by id" + id)
    const newnote = notes.filter((note)=>{ return note._id!==id})
    setNotes(newnote)
  }
  // edit a Note
  const editnote = async (id,title,description,tag)=>{
    const response = await fetch(`${host}/api/notes/updatenote/${id}`,{method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': localStorage.getItem("token")

      },
      body: JSON.stringify({title, description, tag})
    });
    const json = response.json();
    console.log(json);
    
    let newnotes = JSON.parse(JSON.stringify(notes))
   for (let index = 0; index < notes.length; index++) {
    const element = newnotes[index];
    if(element._id === id){
      newnotes[index].title=title;
      newnotes[index].description=description;
      newnotes[index].tag=tag;
      break;
    }
    
   }
   console.log(newnotes);
   
   setNotes(newnotes) 
  }
  return (
    <NoteContext.Provider value={{ notes,addnote,deletenote,editnote,getnote }}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
