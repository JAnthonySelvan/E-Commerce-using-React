import React, { useState } from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Input from "@mui/material/Input";
import TextField from "@mui/material/TextField";
import Button from "react-bootstrap/Button";
import { data, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { fetchUser, createUser } from "../Store/userSlice";
import { loginFetch } from "../Store/userSlice";
import { updateUser } from "../Store/userSlice";
function Update() {
    const {user,error,loading}=useSelector(state=>state.users)
    let dispatch = useDispatch()
  let schema = yup.object().shape({
    name: yup
      .string()
      .required("UserName is Required")
      .max(16, "Name must be in 16 Charactors "),
    password: yup
      .string()
      .required("PassWord is Required")
      .min(8, "PassWord must in 8 charactors"),
    email: yup
      .string()
      .email("Enter a Valid email")
      .required("email is required"),
    age: yup
      .number()
      .integer()
      .positive("Age must be in Positive")
      .min(18, "Age must be abobe 18"),
    cpassword: yup
      .string()
      .required("Confirm PassWord is Required")
      .oneOf([yup.ref("password")], "Passwords do not match"),
  });
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  
  let userData = JSON.parse(localStorage.getItem("user"))
  let userId = userData[0]
  useEffect(()=>{
        dispatch(loginFetch(userId))
  },[])
  useEffect(()=>{
    if(error==""&&loading===false) {
        reset(user[0])
    }
  },[user])
  let navigate = useNavigate()
  let onSubmit = (data) => {
    dispatch(updateUser({id:userId,data}))
    .unwrap()
    .then(()=>alert("Updated Successfully"))
    .then(()=>{
        navigate('/')
    })
    .catch(()=>{
        alert("Failed to Update")
    })
    
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={20}
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        style={{
          width: "50vw",
          display: "grid",
          gap: "15px",
          marginTop: "10vh",
          padding: "50px",
          borderRadius: "30px",
        }}
      >
        <Typography variant="h4" textAlign={"center"}>
          Signin
        </Typography>
        <TextField
          variant="outlined"
        //   label="UserName"
          placeholder="UserName"
          style={{ width: "100%", borderRadius: "30px" }}
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
        />
        {/* <TextField
          variant="outlined"
          label="PassWord"
          style={{ width: "100%" }}
          type="password"
          {...register("password")}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
        <TextField
          variant="outlined"
          label="Confirm PassWord"
          style={{ width: "100%" }}
          type="password"
          {...register("cpassword")}
          error={!!errors.cpassword}
          helperText={errors.cpassword?.message}
        /> */}
        <TextField
          variant="outlined"
          placeholder="E-Mail"
          style={{ width: "100%" }}
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        <TextField
          variant="outlined"
          placeholder="AGE"
          type="number"
          style={{ width: "100%" }}
          {...register("age")}
          error={!!errors.age}
          helperText={errors.age?.message}
        />
        <center>
          <Button variant="primary" style={{ width: "30%" }} type="submit">
            Submit
          </Button>
        </center>
      </Paper>
    </div>
  );
}

export default Update;
