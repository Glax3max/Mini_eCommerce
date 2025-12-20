import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Navbar from './components/Navbar.jsx'
import {Provider } from 'react-redux'
import store from './store/store.jsx'

function App() {

  return (
    <>
    <div className='app bg-neutral-100'>
      <Provider store={store}>
      <BrowserRouter>
        <Navbar />
        <div className='relative top-16'>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/cart' element={<Cart/>}></Route>
        </Routes>
        </div>
      </BrowserRouter>
      </Provider>     
    </div>
    </>
  )
}

export default App
