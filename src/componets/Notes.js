import React, { useEffect , useState } from "react";
import noteContext from "../context/notes/noteContext";
import { useContext, useRef } from "react";
import Noteitem from "./Noteitem";
import AddNote from "./AddNote";
import {useNavigate} from 'react-router-dom'

function Notes(props) {
  const context = useContext(noteContext);
  const history = useNavigate()
  const { notes, getnote, editnote } = context;
  const [note,setNote] = useState({id: "", etitle: "", edescription:"" , etag: ""})
  useEffect(() => {
    if(localStorage.getItem('token')){
      //  eslint-disable-next-line
      getnote();
    }else{
      history("/login")
    }
   
    
  }, []);

  const updatenote = (currentNote) => {
    ref.current.click();
    setNote({ id: currentNote._id, etitle: currentNote.title , edescription: currentNote.description , etag: currentNote.tag} );
    
  };
  const ref = useRef(null);
  const refclose = useRef(null);


  const handleclick = (e)=>{
    
    editnote(note.id, note.etitle, note.edescription, note.etag);
    refclose.current.click();
    props.showAlert("Update Successfully","success")
        
    }

    const onchange = (e)=>{
        setNote({...note,[e.target.name]: e.target.value})
    }
  return (
    <>
      <AddNote showAlert={props.showAlert} />
      <button ref={ref}
        type="button"
        className="btn btn-primary d-none"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        Launch demo modal
      </button>
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
        
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                Edit Note
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body"><form className="my-3">
          <div className="mb-3">
            <label htmlFor="etitle" className="form-label">
              Title
            </label>
            <input
              type="text"
              className="form-control"
              id="etitle"
              name='etitle'
              value={note.etitle}
              aria-describedby="emailHelp"
              onChange={onchange}
            />
            
          </div>
          <div className="mb-3">
            <label htmlFor="edescription" className="form-label">
              Description
            </label>
            <input
              type="text"
              className="form-control"
             id="edescription"
             value={note.edescription}
              name='edescription'
              onChange={onchange}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="etag" className="form-label">
              Tag
            </label>
            <input
              type="text"
              className="form-control"
             id="etag"
              name='etag'
              value={note.etag}
              onChange={onchange}
            />
          </div>
          
        </form></div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
                ref={refclose}
              >
                Close
              </button>
              <button type="button" className="btn btn-primary" onClick={handleclick} >
                update Note
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row my-3 ">
        <h1>Your Notes</h1>
        <div className="=container mx-2">
        {notes.length ===0 && "No note for Display" }
        </div>
        {notes.map((note) => {
          return (
            <Noteitem key={note._id} note={note} updatenote={updatenote} showAlert={props.showAlert} />
          );
        })}
      </div>
    </>
  );
}

export default Notes;
