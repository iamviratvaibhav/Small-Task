import React from 'react'
// import {BrowserRouter as Router, Routes, Route} from 'react-router-dom ';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import TodoList from './components/TodoList';
// import './src/App.css'
function App() {


  return (
    
    <Router>
      <Routes>
        <Route path='/' element={< TodoList/>}/>
      </Routes>
    </Router>
    
  )
}

export default App
