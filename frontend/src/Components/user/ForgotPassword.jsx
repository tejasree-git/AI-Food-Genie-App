import React, { useState } from "react";
import api from "../../utils/api";
import { toast } from "react-toastify";

const ForgotPassword = () => {

  const [email, setEmail] = useState("");

  const submitHandler = async (e)=>{
    e.preventDefault();
    try {
      const { data } = await api.post("/users/forgetPassword", { email });
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  }

  return (
    <div className="row wrapper">
      <div className="col-10 col-lg-5">
        <form className="shadow-lg" onSubmit={submitHandler}>
          <h1 className="mb-3">Forgot Password</h1>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary">
            Send Reset Link
          </button>

        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;