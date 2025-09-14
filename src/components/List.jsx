import React, { useEffect, useRef, useState } from 'react'
import ListHeader from './ListHeader'
import { collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

const List = () => {

  const [movies, setMovies] = useState([]);
  const [filteredMovies,setFilteredMovies]= useState(movies)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const abcRef = collection(db, "movies");
        const snapshot = await getDocs(abcRef);
        const moviesData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setMovies(moviesData);
        setFilteredMovies(moviesData)
      } catch (error) {
        alert("boogawooga");
        console.error(error);
      }
    };

    fetchMovies();
  }, []);

  async function handleDelete(id){
    try {
      await deleteDoc(doc(db,"movies",id))
      setMovies(prev => prev.filter(movie => movie.id !== id));
      setFilteredMovies(prev => prev.filter(movie => movie.id !== id));
      alert('success')
    } catch (error) {
      alert("ERROR")
    }
  }

  async function handleUpdate(id,newstatus) {
    const docRef=doc(db,"movies",id)

    try {
      await updateDoc(docRef,{status:newstatus})
      const newMovies=movies.map((movie,i)=>(
        movie.id===id?{...movie,status:newstatus}:movie
      ))
      setMovies(newMovies)
      setFilteredMovies(newMovies)
      alert('Updated')
    } catch (error) {
      alert('ERROR')
    }
  }
  
  function handleGenre(e){

    const newMovies=movies.filter(movie => {
      if (e.target.value === "All") {
        return true;
      } else if (movie.genre === e.target.value) {
        return true;
      } else {
        return false;
      }
    });

    setFilteredMovies(newMovies)
  }

  function handleStatus(e){

    const newMovies=movies.filter(movie => {
      if (e.target.value === "All") {
        return true;
      } else if (movie.status === e.target.value) {
        return true;
      } else {
        return false;
      }
    });

    setFilteredMovies(newMovies)
  }


  return (
    <div className='bg-cyan-200 h-screen'>
      <ListHeader handleGenre={handleGenre} handleStatus={handleStatus}/>
      <div className='grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mx-2 '>
        {filteredMovies.map((movie)=>(
        <div key={movie.id} className='flex flex-col justify-between bg-slate-500 my-2 text-center p-2 h-56 hover:scale-105'>
          <h1 className='font-bold text-[30px] pt-2 '>{movie.title}</h1>
          <p className='text-lg'>{movie.genre}</p>
          <select onChange={(e)=>{handleUpdate(movie.id,e.target.value)}} name="status" value={movie.status} id={`status-${movie.id}`} className='text-center rounded-lg border px-2 py-1'>
          <option value="-">-</option>
          <option value="Planned">Planned</option>
          <option value="Watching">Watching</option>
          <option value="Completed">Completed</option>
        </select>
          <button id={movie.id} onClick={()=>handleDelete(movie.id)}  className='bg-red-900 text-white p-2 mb-4 hover:scale-105 hover:bg-black rounded-lg'>Delete</button>
        </div>  
      ))}
      </div>
    </div>
  )
}

export default List