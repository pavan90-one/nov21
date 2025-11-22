import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  // Registration Form Logic
  const registerInitialValues = {
    userName: "",
    userLastName: "",
    userEmail: "",
    userPassword: "",
    userPhone: "",
  };

  const registerValidationSchema = Yup.object({
    userName: Yup.string().required("First name is required"),
    userLastName: Yup.string().required("Last name is required"),
    userEmail: Yup.string().email("Invalid email").required("Email is required"),
    userPassword: Yup.string().min(4).required("Password is required"),
    userPhone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone is required"),
  });

  async function handleRegisterSubmit(value) {
    const response = await fetch("http://localhost:5000/add", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(value),
    });
    const result = await response.json();
    if (result.mes == "success") {
      navigate("/users", { state: { refresh: true } });
    } else {
      // Handle error
    }
  }

  // Login Form Logic
  const loginInitialValues = {
    email: "",
    password: "",
  };

  const loginValidationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  async function handleLoginSubmit(values) {
    console.log("Login values:", values);
    alert("Login functionality coming soon!");
  }

  return (
    <div className="split-screen-container">
      {/* Left Pane - Image & Branding */}
      <div className="left-pane">
        <div className="left-pane-content">
          <div className="d-flex justify-content-between align-items-start">
            <h3 className="fw-bold logo-brand">PR Market</h3>
            <Link to="/" className="back-btn">
              <i className="bi bi-arrow-left"></i> Back to website
            </Link>
          </div>
          
          <div className="mb-5">
            <h1 className="display-4 fw-bold mb-3">Capturing Freshness.</h1>
            <p className="lead text-white-50">
              Experience the best quality produce directly from farmers to your table.
            </p>
          </div>
        </div>
      </div>

      {/* Right Pane - Form */}
      <div className="right-pane">
        <div className="form-container-dark">
          <div className="mb-5">
            <h2 className="fw-bold mb-2">{isLogin ? "Welcome back" : "Create an account"}</h2>
            <p className="text-muted">
              {isLogin ? "New to PR Market? " : "Already have an account? "}
              <span 
                className="toggle-link" 
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? "Create an account" : "Log in"}
              </span>
            </p>
          </div>

          {isLogin ? (
            /* Login Form */
            <Formik
              initialValues={loginInitialValues}
              validationSchema={loginValidationSchema}
              onSubmit={handleLoginSubmit}
            >
              <Form className="form-dark">
                <div className="mb-3">
                  <Field
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Email"
                  />
                  <ErrorMessage name="email" component="div" className="text-danger small mt-1" />
                </div>

                <div className="mb-3">
                  <div className="position-relative">
                    <Field
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Enter your password"
                    />
                    <i className="bi bi-eye position-absolute top-50 end-0 translate-middle-y me-3 text-muted" style={{cursor: 'pointer'}}></i>
                  </div>
                  <ErrorMessage name="password" component="div" className="text-danger small mt-1" />
                </div>

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="form-check">
                    <input className="form-check-input bg-transparent border-secondary" type="checkbox" id="rememberMe" />
                    <label className="form-check-label text-muted small" htmlFor="rememberMe">
                      Remember me
                    </label>
                  </div>
                  <a href="#" className="text-muted text-decoration-none small">Forgot Password?</a>
                </div>

                <button type="submit" className="btn-purple">
                  Log in
                </button>
              </Form>
            </Formik>
          ) : (
            /* Registration Form */
            <Formik
              initialValues={registerInitialValues}
              validationSchema={registerValidationSchema}
              onSubmit={handleRegisterSubmit}
            >
              <Form className="form-dark">
                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <Field type="text" name="userName" className="form-control" placeholder="First name" />
                    <ErrorMessage name="userName" component="div" className="text-danger small mt-1" />
                  </div>
                  <div className="col-6">
                    <Field type="text" name="userLastName" className="form-control" placeholder="Last name" />
                    <ErrorMessage name="userLastName" component="div" className="text-danger small mt-1" />
                  </div>
                </div>

                <div className="mb-3">
                  <Field type="email" name="userEmail" className="form-control" placeholder="Email" />
                  <ErrorMessage name="userEmail" component="div" className="text-danger small mt-1" />
                </div>

                <div className="mb-3">
                  <Field type="password" name="userPassword" className="form-control" placeholder="Enter your password" />
                  <ErrorMessage name="userPassword" component="div" className="text-danger small mt-1" />
                </div>

                <div className="mb-3">
                  <Field type="text" name="userPhone" className="form-control" placeholder="Phone number" />
                  <ErrorMessage name="userPhone" component="div" className="text-danger small mt-1" />
                </div>

                <div className="mb-4">
                   <div className="form-check">
                    <input className="form-check-input bg-transparent border-secondary" type="checkbox" id="terms" />
                    <label className="form-check-label text-muted small" htmlFor="terms">
                      I agree to the <a href="#" className="text-light text-decoration-underline">Terms & Conditions</a>
                    </label>
                  </div>
                </div>

                <button type="submit" className="btn-purple">
                  Create account
                </button>
              </Form>
            </Formik>
          )}
          
          <div className="mt-4 text-center">
             <p className="text-muted small mb-3">Or register with</p>
             <div className="d-flex justify-content-center gap-3">
                <button className="btn btn-outline-secondary rounded-circle p-2" style={{width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <i className="bi bi-google text-white"></i>
                </button>
                <button className="btn btn-outline-secondary rounded-circle p-2" style={{width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <i className="bi bi-apple text-white"></i>
                </button>
                <button className="btn btn-outline-secondary rounded-circle p-2" style={{width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <i className="bi bi-facebook text-white"></i>
                </button>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;