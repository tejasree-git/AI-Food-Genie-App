import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { register } from "../../redux/actions/userActions";
import { clearErrors } from "../../redux/slices/userSlice";

const Register = () => {

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    passwordConfirm: "",
    phoneNumber: "",
  });

  const { name, email, password, passwordConfirm, phoneNumber } = user;

  const [avatar, setAvatar] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("/images/images.png");


  const dispatch = useDispatch();
  const navigate = useNavigate();


  const { isAuthenticated, error, loading } = useSelector(
    (state) => state.user
  );


  useEffect(() => {

    if (isAuthenticated) {
      navigate("/");
    }

    if (error) {
      alert(error);
      dispatch(clearErrors());
    }

  }, [dispatch, isAuthenticated, error, navigate]);



  // Handle input changes
  const onChange = (e) => {

    if (e.target.name === "avatar") {

      const file = e.target.files[0];

      if (!file) return;


      if (file.size > 500 * 1024) {
        alert("Please select an image smaller than 500 KB.");
        e.target.value = "";
        return;
      }


      const reader = new FileReader();


      reader.onload = () => {

        if (reader.readyState === 2) {

          setAvatarPreview(reader.result);
          setAvatar(reader.result);

        }

      };


      reader.readAsDataURL(file);


    } else {

      setUser({
        ...user,
        [e.target.name]: e.target.value,
      });

    }

  };




  // Submit register form
  const submitHandler = async (e) => {

    e.preventDefault();


    if (!name || !email || !password || !passwordConfirm || !phoneNumber) {

      alert("Please fill all fields");
      return;

    }


    if (password !== passwordConfirm) {

      alert("Passwords do not match");
      return;

    }



    const userData = {

      name,
      email,
      password,
      passwordConfirm,
      phoneNumber,
      avatar,

    };



    try {

      await dispatch(register(userData));

    } catch (err) {

      console.error(err);

    }

  };





  return (

    <>

      <div className="row wrapper">

        <div className="col-10 col-lg-5 registration-form">

          <form
            className="shadow-lg"
            onSubmit={submitHandler}
            encType="multipart/form-data"
          >


            <h1 className="mb-3">
              Register
            </h1>



            <div className="form-group">

              <label>Name</label>

              <input
                type="text"
                className="form-control"
                name="name"
                value={name}
                onChange={onChange}
                required
              />

            </div>




            <div className="form-group">

              <label>Email</label>

              <input
                type="email"
                className="form-control"
                name="email"
                value={email}
                onChange={onChange}
                required
              />

            </div>




            <div className="form-group">

              <label>Password</label>

              <input
                type="password"
                className="form-control"
                name="password"
                value={password}
                onChange={onChange}
                required
              />

            </div>




            <div className="form-group">

              <label>Password Confirm</label>

              <input
                type="password"
                className="form-control"
                name="passwordConfirm"
                value={passwordConfirm}
                onChange={onChange}
                required
              />

            </div>




            <div className="form-group">

              <label>Phone Number</label>

              <input
                type="number"
                className="form-control"
                name="phoneNumber"
                value={phoneNumber}
                onChange={onChange}
                required
              />

            </div>




            <div className="form-group">

              <label>Avatar</label>


              <div className="d-flex align-items-center">


                <figure className="avatar mr-3">

                  <img
                    src={avatarPreview}
                    className="rounded-circle"
                    alt="Avatar Preview"
                    width="80"
                    height="80"
                  />

                </figure>



                <div className="custom-file">


                  <input

                    type="file"
                    name="avatar"
                    className="custom-file-input"
                    accept="image/*"
                    onChange={onChange}

                  />


                </div>


              </div>


            </div>





            <button

              id="register_button"
              type="submit"
              className="btn btn-block py-3"
              disabled={loading}

            >

              {loading ? "Registering..." : "REGISTER"}

            </button>




          </form>


        </div>


      </div>


    </>

  );

};


export default Register;