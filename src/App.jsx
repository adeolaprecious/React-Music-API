import React from 'react'
import './App.css'
import { Routes, Route} from "react-router-dom";
import Api from './components/Api';

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/api" element={<Api />}></Route>
      </Routes>
    </>
  )
}

export default App