import "./LoginPage.css";
import React, { useState } from "react";
import { Formik, Form, Field } from "formik";
import logInSchema from "../../Components/RegisterSchema/logInSchema";
import axios from "axios";
import { toast } from "react-toastify";
import { ThreeDots } from "react-loader-spinner";
import { $auth } from "../../store/auth";
import { useRecoilState } from "recoil";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [auth, setAuth] = useRecoilState($auth);

  async function handleLogin(values, actions) {
    setIsLoading(true);
    try {
      const data = await axios.get(
        `http://localhost:3004/users?email=${values.email}&password=${values.password}`
      );
      console.log(data);

      if (data.data.length) {
        toast.success("Login Successfully");
        const authData = { isAuth: true, user: data.data[1] };
        setAuth(authData);
        localStorage.setItem("logged in", JSON.stringify(authData));
        navigate("/");
      }
    } catch (error) {
      console.log("error Data");
    } finally {
      setIsLoading(false);
      actions.resetForm();
      console.log(auth);
    }
  }

  const initialValues = {
    email: "",
    password: "",
  };

  if (isLoading)
    return (
      <ThreeDots
        visible={true}
        height="80"
        width="80"
        color="#4fa94d"
        radius="9"
        ariaLabel="three-dots-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    );

  return (
    <div className="LoginPage">
      <Formik
        initialValues={initialValues}
        validationSchema={logInSchema}
        onSubmit={handleLogin}
      >
        {({ errors }) => (
          <Form>
            <div className="email">
              <div className="inemail">
                <label htmlFor="email">Email</label>
                <Field className="field" type="email" name="email"></Field>
              </div>
              <span>{errors.email && <small>{errors.email}</small>}</span>
            </div>

            <div className="password">
              <div className="inpassword">
                <label htmlFor="password">Password</label>
                <Field
                  className="field"
                  type="password"
                  name="password"
                ></Field>
              </div>
              <span>{errors.password && <small>{errors.password}</small>}</span>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
