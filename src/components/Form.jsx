import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

const Form = () => {
  const [title,setTitle]=useState('')
  const [genre,setGenre]=useState('-')
  const [status,setStatus]=useState('-')
  const nav=useNavigate();

  async function handleAdd(){
    try {
      await addDoc(collection(db, "movies"), {
        title: title.charAt(0).toUpperCase() + title.slice(1),
        genre: genre,
        status: status,
        time: serverTimestamp()
      });
      alert("Movie Added Successfully!");
      nav('/')
    } catch (error) {
      alert("Error: Movie Not Added");
    }
  }

  return (
    <div className='h-screen bg-cyan-200'>
      <div className='bg-slate-600 p-4 h-1/2 flex flex-col justify-between'>
        <h1 className='font-extrabold text-5xl py-3 text-center'>ADD A MOVIE</h1>
        <div className='md:flex p-2'>
          <p className='font-bold pr-1 text-2xl'>Movie Title:</p>
          <input value={title} onChange={(e)=>{setTitle(e.target.value)}} type="text" placeholder='Write Title Here...' className='border px-1 md:flex-1 mr-1 w-full' />
        </div>
        <div className='flex p-2'>
          <h2 className='font-bold pr-1 text-2xl'>Genre:</h2>
          <select value={genre} onChange={(e)=>{setGenre(e.target.value)}} name="genre" id="genre" className='text-center rounded-lg border px-2 py-1'>
              <option value="-">-</option>
              <option value="Action">Action</option>
              <option value="Comedy">Comedy</option>
              <option value="Drama">Drama</option>
              <option value="Horror">Horror</option>
              <option value="Romance">Romance</option>
              <option value="Sci-Fi">Sci-Fi</option>
              <option value="Thriller">Thriller</option>
          </select>
        </div>
        <div className='flex p-2'>
          <h2 className='font-bold pr-1 text-2xl'>Status:</h2>
          <select value={status} onChange={(e)=>{setStatus(e.target.value)}} name="status" className='text-center rounded-lg border px-2 py-1'>
            <option value="-">-</option>
            <option value="Planned">Planned</option>
            <option value="Watching">Watching</option>
            <option value="Completed">Completed</option>
          </select>  
        </div>
        <div className='text-center'>
           <button onClick={handleAdd} className='bg-red-700 text-white p-2 rounded-lg w-full hover:bg-black hover:scale-105 lg:max-w-screen-sm'>Add</button>
        </div>
        </div>
      <button onClick={()=>nav('/')} className='bg-cyan-500 mt-[100px] text-white p-2 rounded-lg w-full hover:bg-blue-500 hover:scale-105'>Back to List</button> 
    </div>  
  )
}

export default Form