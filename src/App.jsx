import React, { useState } from "react";



const App =()=>{
  const [note,setNote]=useState('')
  const [notes,setNotes]=useState([])
  const [editIndex,setEditIndex] = useState(null)

const handleSubmit = (e) => {
  e.preventDefault()

 
  if (editIndex !== null) {
    const updatedNotes = notes.map((item, idx) => {
      if (idx === editIndex) {
        return note
      }
      return item
    })
    setNotes(updatedNotes)
    setEditIndex(null)
  }
  else {
    const storeNotes = [...notes, note]
    setNotes(storeNotes)
  }
  setNote('')
}

  const deleteNote = (idx)=>{
    setNotes(notes.filter((not,id)=>
      id!=idx
    ))

  }

  const updateNote = (idx)=>{
    setNote(notes[idx])
    setEditIndex(idx)


  }


  return(<div className="container  ">

  <form action="" onSubmit={handleSubmit}>

    <textarea name="" id="" value={note} onChange={(e)=>{setNote(e.target.value)}} placeholder="Write your note here..." className="
    w-full
    h-[53vh]
    rounded-2xl
    border
    border-gray-300
    bg-white
    p-4
    text-lg
    text-gray-800
    outline-none
    transition-all
    duration-200
    resize-none
    focus:border-blue-500
    focus:ring-4
    focus:ring-blue-200
    hover:shadow-md
    mb-3
  " >

    </textarea>

    

    <div className="livpreveiw border border-cyan p-1">
     {note}
    </div>
    <button type="submit" className="
    mt-4
    px-4
    py-2
    rounded-xl
    bg-cyan-500
    text-white
    font-semibold
    text-lg
    shadow-[0_0_15px_rgba(34,211,238,0.6)]
    transition-all
    duration-300
    hover:bg-cyan-400
    hover:shadow-[0_0_25px_rgba(34,211,238,0.9)]
    active:scale-95
  ">Save</button>



  </form>

<div className="container2 flex flex-wrap flex-row">
  <div className="savedNotes">
    {
    notes.map((not,idx)=>{
      return(
     <div key={idx}>
      <div className="preveiw " >{not}</div>
        <div className="delete" onClick={()=>{deleteNote(idx)}}>
    <button className="DeleteButton     mt-4
    px-4
    py-2
    rounded-xl
    bg-cyan-500
    text-white
    font-semibold
    text-lg
    shadow-[0_0_15px_rgba(34,211,238,0.6)]
    transition-all
    duration-300
    hover:bg-cyan-400
    hover:shadow-[0_0_25px_rgba(34,211,238,0.9)]
    active:scale-95">Delete</button>
  </div>
  <div className="update" onClick={()=>{updateNote(idx)}}>
    <button className="UpdateButton     mt-4
    px-4
    py-2
    rounded-xl
    bg-cyan-500
    text-white
    font-semibold
    text-lg
    shadow-[0_0_15px_rgba(34,211,238,0.6)]
    transition-all
    duration-300
    hover:bg-cyan-400
    hover:shadow-[0_0_25px_rgba(34,211,238,0.9)]
    active:scale-95">Update</button>
  </div>


      </div>
    )})}
  </div>

</div>


  </div>)
}

export default App