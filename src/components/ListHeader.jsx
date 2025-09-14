import React from 'react'
import { useNavigate } from 'react-router-dom'
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

const ListHeader = ({handleGenre,handleStatus}) => {

  const nav=useNavigate()

  return (
    <div className='flex justify-between items-center bg-cyan-500 p-2 md:px-4' >
      <h1 className='py-2 md:text-[50px] font-bold '>My Movie List</h1>
      <div className='flex justify-evenly items-center flex-1 mx-5 md:justify-center md:space-x-28'>
        <select onChange={handleGenre} name="genre" id="genre" className='md:text-[20px] md:w-48 text-center'>
          <option value="All">All</option>
          <option value="Action">Action</option>
          <option value="Comedy">Comedy</option>
          <option value="Drama">Drama</option>
          <option value="Horror">Horror</option>
          <option value="Romance">Romance</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Thriller">Thriller</option>
        </select>
        <select onChange={handleStatus} name="status" id="status" className='md:text-[20px] md:w-48 text-center'>
          <option value="All">All</option>
          <option value="Planned">Planned</option>
          <option value="Watching">Watching</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
      <button onClick={()=>nav('/form')} className='bg-blue-500 w-12 md:text-[20px] md:px-4 md:w-20 rounded-lg hover:text-cyan-200 hover:bg-black'>Add more</button>
    </div>
  )
}

export default ListHeader