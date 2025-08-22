import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { RecoilRoot } from 'recoil';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RecoilRoot>
      <App />
    </RecoilRoot>
  </React.StrictMode>
);

// npm i -D react-router-dom
// npm i -D react-router-dom@latest
// npm i axios
// npm i recoil
// npm i font-awesome
// npm i formik
// npm i yup
// npm install react-hook-form