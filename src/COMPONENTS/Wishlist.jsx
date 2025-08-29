import React from 'react'
import {useSelector} from "react-redux"
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { FaCartPlus } from "react-icons/fa6";
import { MdEditDocument } from "react-icons/md";
import { AiTwotoneDelete } from "react-icons/ai";
import { useDispatch } from 'react-redux';
import { addToCart,removeFromCart } from '../Store/cartSlice';

function Wishlist() {
    let cartProduct = useSelector(state=>{return state.cart})

    console.log(cartProduct)
    let dispatch = useDispatch()
    let handleDelete =(id)=>{
        dispatch(removeFromCart(id))
        console.log(id)
    }
  return (
    <div>
      <p>Wishlist</p>
      <section className="products">
        {cartProduct.map((product) => {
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
                  <Button
                    variant="danger"
                    onClick={() => {
                      handleDelete(product.id)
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
    </div>
  );
}

export default Wishlist