import api from "../../utils/api";

import {
  loginRequest,
  loginSuccess,
  loginFail,
  loadUserFail,
  logoutSuccess,
  logoutFail,
  updateRequest,
  updateSuccess,
  updateFail,
} from "../slices/userSlice";

// =====================
// Login
// =====================
export const login = (email, password) => async (dispatch) => {
  try {
    dispatch(loginRequest());

    const { data } = await api.post("/users/login", {
      email,
      password,
    });

    dispatch(loginSuccess(data.user || data.data?.user));
  } catch (error) {
    dispatch(loginFail(error.response?.data?.message || error.message));
  }
};

// =====================
// Register
// =====================
export const register = (userData) => async (dispatch) => {
  try {
    dispatch(loginRequest());

    const { data } = await api.post("/users/signup", userData, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    dispatch(loginSuccess(data.user || data.data?.user));
  } catch (error) {
    dispatch(loginFail(error.response?.data?.message || error.message));
  }
};

// =====================
// Load Logged-in User
// =====================
export const loadUser = () => async (dispatch) => {
  try {
    dispatch(loginRequest());

    const { data } = await api.get("/users/me");

    dispatch(loginSuccess(data.user || data.data));
  } catch (error) {
    dispatch(loadUserFail(error.response?.data?.message || error.message));
  }
};

// =====================
// Update Profile
// =====================
export const updateProfile = (userData) => async (dispatch) => {
  try {
    dispatch(updateRequest());

    const { data } = await api.put("/users/me/update", userData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    dispatch(updateSuccess(data.success));
  } catch (error) {
    dispatch(updateFail(error.response?.data?.message || error.message));
  }
};

// =====================
// Logout
// =====================
export const logout = () => async (dispatch) => {
  try {
    await api.get("/users/logout");

    dispatch(logoutSuccess());
  } catch (error) {
    dispatch(logoutFail(error.response?.data?.message || error.message));
  }
};