import React, { useEffect, useState } from "react";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { Form } from "react-router-dom";
import axios from "axios";
import Products from "./Products";

function AddProduct() {
  let [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("http://localhost:4000/products", { method: "GET" })
      .then((res) => {
        return res.json();
      })
      .then((res) => setProducts(res));
  }, []);
  useEffect(()=>{
    setKey(products.length+1)
  },[products])
  let [key,setKey] = useState(1)
  console.log(key)
  let [newProduct, setNewProduct] = useState({
    id: String(key),
    title: "",
    description: "",
    price: 109.95,
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    rating: {
      rate: 0,
      count: 0,
    },
  });
  useEffect(()=>{
    setNewProduct({
    id: String(key),
    title: "",
    description: "",
    price: 109.95,
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    rating: {
      rate: 0,
      count: 0,
    },
  });},[key])
  
  const handleChange = (e) => {
    let { value, name } = e.target;
    let fieldName = name.split("rating.")[1];
    if (name.includes("rating.")) {
      setNewProduct({
        ...newProduct,
        rating: {
          ...newProduct.rating,
          [fieldName]: value,
        },
      });
    } else {
      console.log({ ...newProduct, name: value });
      setNewProduct({ ...newProduct, [name]: value });
    }
  };
  const addNewProduct = (e) => {
    e.preventDefault();
    fetch("http://localhost:4000/products", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newProduct),
    })
    alert("ADDED SUCCESSFULLY")
    setKey(key+1)
    // setNewProduct({
    //   id: key,
    //   title: "",
    //   description: "",
    //   price: 109.95,
    //   category: "men's clothing",
    //   image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    //   rating: {
    //     rate: 0,
    //     count: 0,
    //   },
    // });
  };
  return (
    <div>
      AddProduct
      <Paper
        elevation={20}
        style={{ width: "500px", margin: "20px auto", padding: "20px" }}
      >
        <Typography textAlign={"center"} variant="h3">
          Create New Product
        </Typography>
        <Grid
          component="form"
          onSubmit={(e) => {
            addNewProduct(e);
          }}
          style={{ display: "grid", gap: "10px" }}
        >
          <TextField
            id="outlined-basic"
            value={newProduct.title}
            name="title"
            label="TITLE"
            variant="outlined"
            onChange={(e) => {
              handleChange(e);
            }}
            style={{ textAlign: "center", width: "100%" }}
          />

          <TextField
            id="outlined-basic"
            value={newProduct.description}
            name="description"
            label="DESCRIPTION"
            variant="outlined"
            onChange={(e) => {
              handleChange(e);
            }}
            style={{ textAlign: "center", width: "100%" }}
          />

          <Grid container spacing={2}>
            <Grid size={6}>
              <TextField
                id="outlined-basic"
                name="rating.rate"
                value={newProduct.rating.rate}
                label="RATE"
                variant="outlined"
                type="number"
                onChange={(e) => {
                  handleChange(e);
                }}
                style={{ textAlign: "center", width: "100%" }}
              />
            </Grid>
            <Grid size={6}>
              <TextField
                id="outlined-basic"
                name="rating.count"
                label="COUNT"
                value={newProduct.rating.count}
                variant="outlined"
                type="number"
                onChange={(e) => {
                  handleChange(e);
                }}
                style={{ textAlign: "center", width: "100%" }}
              />
            </Grid>
          </Grid>
          <Button variant="contained" type="submit">
            ADD
          </Button>
        </Grid>
      </Paper>
    </div>
  );
}

export default AddProduct;
