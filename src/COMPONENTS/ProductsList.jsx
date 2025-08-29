import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import {Atom} from "react-loading-indicators"
import useFetch from "./HOOKS/UseFetch";
import { FaCartPlus } from "react-icons/fa6";
import { MdEditDocument } from "react-icons/md";
import { AiTwotoneDelete } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2"
import { IoBagAddOutline } from "react-icons/io5";
import {addToCart,removeFromCart} from "../Store/cartSlice"
import {useDispatch, useSelector} from "react-redux"

function ProductsList() {
  
  // let [products, setProducts] = useState([]);
  // let [error,setError] = useState("")
  // let [loading,setLoading]= useState(true)
  // useEffect(() => {
  //   fetch("http://localhost:4000/products", { method: "GET" })
  //     .then((res) => {
  //       if(res.ok){
  //         // console.log(res.ok)
  //         return res.json();
  //       }
  //       else{
  //         throw new Error("Appropriate Request")
  //       }
  //     })
  //     .then((res) => setProducts(res))
  //     .catch((err)=>{
  //       setError(err.message)
  //     })
  //     .finally(setLoading(false))
  // }, []);

  let { products, error, loading, setProducts } = useFetch( "http://localhost:4000/products" );
  const cartProduct = useSelector((state) => state.cart);
let navigation = useNavigate()
if(loading){
  return (
    <center>
      <Atom
        color="#3155cc"
        size="large"
        text="Loading....."
        textColor="#bd14db"
      />
    </center>
  );
}
 let handleDelete =(id)=>{
    Swal.fire({
      title: "Do you want to save the changes?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
      denyButtonText: `Don't save`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        axios.delete(`http://localhost:4000/products/${id}`)
        .then(()=>{let newProduct = products.filter((product) => product.id !== id);
      setProducts(newProduct);})
        Swal.fire("Saved!", "", "success");
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
      
    });
    
    
 }
 
 let dispatch = useDispatch()
  let addCart =(product)=>{
    let checkProduct = cartProduct.some(cartItems=>cartItems.id===product.id)
    console.log(checkProduct)
    if(!checkProduct){
      dispatch(addToCart(product))
    }
    else{
      alert("You already added")
    }
      
 }
  return (
    <div>
      <center>
        <h1>Products List</h1>
      </center>
      <Button variant="info" style={{width: "50px", margin:"20px"}} onClick={()=>{
        navigation("/add")
      }}>
        <IoBagAddOutline style={{fontSize:"30px", textAlign:"center",fontWeight:"500px"}}/>
      </Button>
      <section className="products">
        {products.map((product) => {
          return (
            <Card key={product.id} style={{ width: "18rem", height: "30rem" }}>
              <center>
                <Card.Img
                  variant="top"
                  src={product.image}
                  style={{ width: "9rem", height: "12rem" }}
                />
              </center>

              <Card.Body
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Card.Title
                  style={{
                    overflow: "scroll",
                    scrollbarWidth: "none",
                    height: "70px",
                  }}
                >
                  {product.title}
                </Card.Title>
                <Card.Text
                  style={{
                    overflow: "scroll",
                    scrollbarWidth: "none",
                    height: "100px",
                    width: "100%",
                  }}
                >
                  {product.description}
                </Card.Text>
                <Card.Subtitle>${product.price}</Card.Subtitle>
                <Card.Footer
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                    width: "114%",
                    marginTop: "5px",
                  }}
                >
                  <Button variant="primary" style={{}} onClick={()=>{
                    addCart(product)
                  }}>
                    <FaCartPlus />
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      navigation(`/update/${product.id}`);
                    }}
                  >
                    <MdEditDocument />
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => {
                      handleDelete(product.id);
                    }}
                  >
                    <AiTwotoneDelete />
                  </Button>
                </Card.Footer>
              </Card.Body>
            </Card>
          );
        })}
      </section>
      <center>{error && <h3 style={{ color: "red" }}>{error}!</h3>}</center>
    </div>
  );
}

export default ProductsList;

    