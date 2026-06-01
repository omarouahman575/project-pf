
import Login from './register/login.jsx'
import Register from './register/register.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Layout from './layout/layout.jsx'
import Products from './pages/Products.jsx'
import Update from './pages/Update.jsx'
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Category from './pages/Category.jsx';
import Cart from './pages/Cart.jsx';
import Order from './pages/Orders.jsx';
import AdminOrders from './pages/AdminOrders.jsx';




function App() {

  return (
    <>
    <BrowserRouter>
        
         
    
          <Layout>
             <Routes>
    
               <Route path='/' element={<Home/>} />
               <Route path='/about' element={<About/>} />
               <Route path='/category' element={<Category/>} />
               <Route path='/products' element={<Products/>}/>
               <Route path='/register' element={<Register/>} />
               <Route path='/login' element={<Login/>} />
               <Route path='/updateuser' element={<Update/>} />
               <Route path='/cart' element={<Cart/>} />
               <Route path='/order' element={<Order/>} />
               <Route path='/admin/orders'  element={<AdminOrders/>} />

             </Routes>
          </Layout>
    </BrowserRouter>
      
    </>
  )
}

export default App
