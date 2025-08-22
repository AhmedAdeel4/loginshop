import './RegisterPage.css'
import React from "react";
import { Formik, Form, Field } from "formik";
import {yupValidation} from '../../Components/RegisterSchema/yupValidation'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function RegisterPage () {

        const navigate = useNavigate();
        
        function handleRegister(values, actions) {
          const newData = {...values};
          delete newData.cpassword;
          axios.post('http://localhost:3004/users', newData).then(()=> console.log('register successfully'));
            actions.resetForm();
          navigate('/login')
        }

        const initialValues = {
        name: "",
        email: "",
        password: "",
        cpassword: "",
        };
        return (
            <div className='LoginPage'>
    
                <Formik 
                initialValues={initialValues}
                validationSchema={yupValidation}
                onSubmit={handleRegister}
                >
            {({errors}) => (
                <Form>
                    <div className="name" >
                  <div className="inname">
                    <label htmlFor="name">Name</label>
                    <Field id='field' type='text' name='name'></Field>
                  </div>
                  <span>{errors.name && <small>{errors.name}</small>}</span>
                     </div>

                    <div className="email">
                  <div className="inemail">
                    <label htmlFor="email">Email</label>
                    <Field id='field' type='email' name='email'></Field>
                  </div>
                  <span>{errors.email && <small>{errors.email}</small>}</span>
                    </div>

                    <div className="password">
                  <div className="inpassword">
                    <label htmlFor="password">Password</label>
                    <Field id='field' type='password' name='password'></Field>
                  </div>
                  <span>{errors.password && <small>{errors.password}</small>}</span>
                    </div>

                    <div className="cpassword">
                  <div className="incpassword">
                    <label htmlFor="cpassword">Confirm Password</label>
                    <Field id='field' type='password' name='cpassword'></Field>
                  </div>
                  <span>{errors.cpassword && <small>{errors.cpassword}</small>}</span>
                    </div>

                    <button id='btn-login' type="submit">Sign In</button>
                </Form>
            )}
            </Formik>
            </div>
        );
}
