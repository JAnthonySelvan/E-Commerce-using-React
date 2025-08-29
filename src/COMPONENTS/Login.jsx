import React, { useEffect, useState } from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Input from "@mui/material/Input";
import TextField from "@mui/material/TextField";
import Button from "react-bootstrap/Button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { loginFetch } from "../Store/userSlice";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Atom } from "react-loading-indicators";
import { useNavigate } from "react-router-dom";

function Login() {
  let [iD, setiD] = useState(null);
  let schema = yup.object().shape({
    name: yup.string().required("useeName is required"),
    password: yup.string().min(8, "PassWord nust be in 8 Charactors"),
  });
  let {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const { user, loading, error } = useSelector((state) => {
    return state.users;
  });
  let navigate = useNavigate();
  let dispatch = useDispatch();
  let onSubmit = (data) => {
    dispatch(loginFetch(data));
  };
  useEffect(() => {
    if (error === "" && loading === false && localStorage.getItem("user")) {
      navigate("/");
    } else {
      console.log(error);
    }
  }, [user, error, localStorage.getItem("user")]);
  return (
    <div>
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
            Login
          </Typography>
          <TextField
            variant="outlined"
            label="UserName"
            style={{ width: "100%", borderRadius: "30px" }}
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          <TextField
            variant="outlined"
            label="PassWord"
            style={{ width: "100%" }}
            type="password"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
          <center>
            <Button variant="primary" style={{ width: "30%" }} type="submit">
              Submit
            </Button>
          </center>
          <p
            style={{
              textDecoration: "underline",
              textAlign: "center",
              color: "blue",
              cursor: "pointer",
            }}
            onClick={() => {
              navigate("/Signin");
            }}
          >
            Click to signin
          </p>
        </Paper>
      </div>
      {error && (
        <div>
          <h3 style={{ textAlign: "center", color: "red" }}>{error}</h3>
          <span>
            <p
              style={{
                textDecoration: "underline",
                textAlign: "center",
                color: "blue",
                cursor: "pointer",
              }}
              onClick={() => {
                navigate("/Signin");
              }}
            >
              Click to signin
            </p>
          </span>
        </div>
      )}
    </div>
  );
}

export default Login;
