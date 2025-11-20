import React, { useState } from 'react'
import noteContext from "../context/notes/noteContext";
import { useContext } from "react";

function AddNote(props) {
    const context = useContext(noteContext);
    const { addnote } = context;
    const [note,setNote] = useState({title: "", description:"" , tag: ""})
    const handleclick = (e)=>{
        e.preventDefault();
        addnote(note.title,note.description,note.tag)
        setNote({title: "", description:"" , tag: ""})
        props.showAlert("Added Successfully","success")
    }

    const onchange = (e)=>{
        setNote({...note,[e.target.name]: e.target.value})
    }
  return (
    
      <div className="container my-3">
        <h1>Add Note</h1>
        <form className="my-3">
          <div className="mb-3">
            <label htmlFor="title" className="form-label">
              Title
            </label>
            <input
              type="text"
              className="form-control"
              id="title"
              name='title'
              aria-describedby="emailHelp"
              onChange={onchange}
              value={note.title}
            />
            
          </div>
          <div className="mb-3">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <input
              type="text"
              className="form-control"
             id="description"
              name='description'
              onChange={onchange}
              value={note.description}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="tag" className="form-label">
              Tag
            </label>
            <input
              type="text"
              className="form-control"
             id="tag"
              name='tag'
              onChange={onchange}
              value={note.tag}
            />
          </div>
          
          <button disabled={note.title.length<5 || note.description.length<5} type="submit" className="btn btn-primary" onClick={handleclick}>
            Add Note
          </button>
        </form>
      </div>
    
  )
}

export default AddNote
