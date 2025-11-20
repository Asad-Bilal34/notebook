const express = require("express");
const router = express.Router();
const userfetch = require("../middleware/userfetch");
const Notes = require("../models/Notes");
const user = require("../models/User");
const { body, validationResult } = require("express-validator");

// Route:1 Get allnotes
router.get("/fetchnotes", userfetch, async (req, res) => {
  try {
    const notes = await Notes.find({ user: req.user.id });
    res.json(notes);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("internal server error");
  }
});

// Route:2 Add notes
router.post(
  "/addnote",
  userfetch,
  [
    body("title", "Enter a valid title").isLength({ min: 4 }),
    body("description", "description must be atleast 5 characters").isLength({
      min: 5,
    }),
  ],
  async (req, res) => {
    try {
      const { title, description, tag } = req.body;

      // if error occured return bad request
      const error = validationResult(req);
      if (!error.isEmpty()) {
        return res.status(400).json({ error: error.array() });
      }
      const note = new Notes({
        title,
        description,
        tag,
        user: req.user.id,
      });
      const savenote = await note.save();
      res.json(savenote);
    } catch (error) {
      console.error(error.message);
      res.status(500).send("internal server error");
    }
  }
);


// Route:3 Update notes
router.put(
  "/updatenote/:id",
  userfetch,
  async (req, res) => {
    try {
      const {title,description,tag} = req.body;
      // newnote object
      const newNote = {};
      if(title){newNote.title = title};
      if(description){newNote.description = description};
      if(tag){newNote.tag = tag};
  
      // find note for updated and update it 
      let note = await Notes.findById(req.params.id);
      if(!note){return res.status(404).send("Not found")};
  
      if(note.user.toString() !== req.user.id){
          return res.status(401).send("Not Allowed");
      }
      note = await Notes.findByIdAndUpdate(req.params.id,{$set: newNote},{new:true})
      res.json({note})
      
    } catch (error) {
      console.error(error.message);
      res.status(500).send("internal server error");
    }

  })


// Route:4 Delete notes
router.delete(
  "/deletenote/:id",
  userfetch,
  async (req, res) => {
    try {
      // const {title,description,tag} = req.body;
      // find note for updated and update it 
      let note = await Notes.findById(req.params.id);
      if(!note){return res.status(404).send("Not found")};
  
      if(note.user.toString() !== req.user.id){
          return res.status(401).send("Not Allowed");
      }
      note = await Notes.findByIdAndDelete(req.params.id)
      res.json({"success": "Note hase been Deleted" ,note:note })
      
    } catch (error) {
      console.error(error.message);
      res.status(500).send("internal server error");
    }

  })  

module.exports = router;
