import Button from 'react-bootstrap/Button';
import Navigation from './COMPONENTS/Navigation';
import Login from "./COMPONENTS/Login";
import Home from "./COMPONENTS/Home";
import Signin from "./COMPONENTS/Signin";
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Products from './COMPONENTS/Products';
import ProductsList from './COMPONENTS/ProductsList';
import ProductsDetails from './COMPONENTS/ProductsDetails';
import AddProduct from './COMPONENTS/AddProduct';
import UpdateProduct from './COMPONENTS/UpdateProduct';
import Wishlist from './COMPONENTS/Wishlist';
import Update from './COMPONENTS/Update';
function App() {
    if(!localStorage.getItem("cart")){
      localStorage.setItem("cart",JSON.stringify([]))
    }
  return (
    <>
    <Router>
      <Navigation/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/signin' element={<Signin/>} />
        <Route path='/products' element={<Products/>}>
          <Route index element ={<ProductsList/>}/>
          <Route path='details' element={<ProductsDetails/>}/>
        </Route>
        <Route path='/add' element={<AddProduct/>}/>
        <Route path='/update/:id' element={<UpdateProduct/>}/>
        <Route path='/wishlist' element={<Wishlist/>} />
        <Route path='/update' element={<Update/>}/>
      </Routes>
    </Router>
    </>
  );
}

export default App
