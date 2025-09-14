import { useState } from 'react'
import {createBrowserRouter, createRoutesFromElements, Route, RouterProvider} from 'react-router-dom'
import List from './components/List'
import Form from './components/Form'

function App() {

  const router=createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path='/' element={<List/>} />
        <Route path='/form' element={<Form/>} />
      </>
    )
  )

  return (
    <RouterProvider router={router}/>
  )
}

export default App
