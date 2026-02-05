import { useState } from 'react'
import axios from "axios"
import './App.css'
import { useEffect } from 'react'

function App() {

  const [notes, setnotes] = useState([])

  function fetchapi(){
    axios.get("http://localhost:3000/api/notes")
    .then((res)=>{
      setnotes(res.data.notes) 
      
    }) 
  }

  useEffect(()=>{
    fetchapi()
  },[])

function handlersubmit(e){
  e.preventDefault()
  const {title,description}=e.target.elements
  
  axios.post("http://localhost:3000/api/notes",{
    title:title.value,
    description:description.value
  })
  .then((res)=>{
    console.log(res.data);
    fetchapi()
    title.value=''
    description.value=''
  })
  
}

function handledelete(noteId){
  axios.delete("http://localhost:3000/api/notes/"+noteId)
    .then((res)=>{
      console.log(res.data);
      fetchapi()
    })
  
}

  return (
    <>

    <form className='form-created' onSubmit={handlersubmit}>
      <input type="text" name='title' placeholder='title' />
      <input type="text" name='description' placeholder='description' />
      <button>create note</button>
    </form>

     <div className="notes">
        {
          notes.map(note=>{
            return <div className="note">
              <h1>{note.title}</h1>
              <p>{note.description}</p>
              <button onClick={()=>{handledelete(note._id)}}>delete</button>
            </div>
          })
        }
    </div>

    </>
  )
}

export default App
