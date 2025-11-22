import { useState } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Header from './Components/Header/Header'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Login from './Components/Login/Login'
import Users from './Components/Users/Users'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header></Header>
    
    <Routes>
        <Route path='/' element={<Home></Home>} ></Route>
        <Route path='/Home' element={<Home></Home>} ></Route>
        <Route path='/About' element={<About></About>} ></Route>
        <Route path='/Contact' element={<Contact></Contact>} ></Route>
        <Route path='/Login' element={<Login></Login>} ></Route>
        <Route path='/users' element={<Users></Users>} ></Route>
        <Route path="/add/:id" element={<Login />} />
    </Routes>
   
    </>
  )
}

export default App
