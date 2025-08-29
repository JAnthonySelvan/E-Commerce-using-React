import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { data } from "react-router-dom";
//GET
export const fetchUser = createAsyncThunk("users/fetchUser", async () => {
  let res = await fetch("http://localhost:4000/users", { method: "GET" });
  if (!res.ok) {
    throw new Error("Unable To Fetch Users");
  } else {
    let data = await res.json();
    return data;
  }
});
//POST
export const createUser = createAsyncThunk(
  "users/createUser",
  async (params) => {
    let res = await fetch("http://localhost:4000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(params),
    });
    if (!res.ok) {
      throw new Error("Unable to Update Try again!");
    } else {
      let data = await res.json();
      return data;
    }
  }
);
export const loginFetch = createAsyncThunk(
  "users/loginFetch",
  async (params) => {
    let queryString = new URLSearchParams(params).toString();
    const url = `http://localhost:4000/users?${queryString}`;
    let res = await fetch(url);
    if (!res.ok) {
      throw new Error("User Not Found");
    } else {
      return res.json()
    }
  }
);
export const updateUser = createAsyncThunk("users/updateUser", async (params) => {
  console.log(params)
  const{id,data}=params
  let res = await fetch(`http://localhost:4000/users/${id.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error("Unable to Update Try again!");
  } else {
    let data = await res.json();
    return data;
  }
});
const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    user: null,
    error: "",
    loading: true,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUser.pending, (state) => {
      state.loading = true;
      state.error = "";
    });
    builder.addCase(fetchUser.fulfilled, (state, action) => {
      state.error = "";
      state.loading = false;
      state.users = action.payload;
    });
    builder.addCase(fetchUser.rejected, (state, action) => {
      state.loading=false
      state.error = action.error.message;
    });
    builder.addCase(createUser.pending, (state) => {
      state.loading = true;
      state.error = "";
    });
    builder.addCase(createUser.rejected, (state, action) => {
      state.error = action.error.message;
      state.loading = false;
    });
    builder.addCase(createUser.fulfilled, (state, action) => {
      state.error = "";
      state.loading = false;
      state.users = state.users.push(action.payload);
    });
    builder.addCase(loginFetch.pending, (state) => {
      state.loading = true;
      state.error = "";
    });
    builder.addCase(loginFetch.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message
      console.log(state.error)
    });
    builder.addCase(loginFetch.fulfilled, (state, action) => {
      try{state.loading=false
      let {id} = action.payload[0]
      state.user=action.payload
      console.log(id);
      localStorage.setItem("user", JSON.stringify([{ id: id }]));
    }
    catch{
      state.error="User Details Not Found"
    }
      
    });
    builder.addCase(updateUser.fulfilled,(state,action)=>{
      state.users=action.payload
    })
  },
});

export default userSlice.reducer;
