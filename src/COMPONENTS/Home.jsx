import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { loginFetch } from "../Store/userSlice";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, error, loading } = useSelector((state) => state.users);

  const [username, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userAge, setUserAge] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      const data = JSON.parse(userData);
      const userId = data[0];
      console.log("UserId:", userId);
      dispatch(loginFetch(userId));
    } else {
      navigate("/login");
    }
  }, [dispatch, navigate]);

  useEffect(() => {
    if (error === "" && loading === false && user.length > 0) {
      const { name, email, age } = user[0];
      setUserName(name);
      setUserEmail(email);
      setUserAge(age);
    }
  }, [user, error, loading]);

  return (
    <center>
      <Card style={{ width: "18rem", height: "50vh" }}>
        <Card.Img
          variant="top"
          src="https://www.vhv.rs/dpng/d/421-4213525_png-file-svg-single-user-icon-png-transparent.png"
        />
        <Card.Body>
          <Card.Title>{username}</Card.Title>
          <Card.Text>{userEmail}</Card.Text>
          <Card.Text>{userAge}</Card.Text>
          <Button
            variant="primary"
            onClick={() => {

              navigate("/update");
            }}
          >
            Update
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              localStorage.clear();
              navigate("/login");
            }}
          >
            Logout
          </Button>
        </Card.Body>
      </Card>
    </center>
  );
}

export default Home;
