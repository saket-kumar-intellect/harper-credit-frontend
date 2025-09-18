import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ApplyPage } from './pages/ApplyPage';
import { StatusPage } from './pages/StatusPage';
import './styles.css';

const router = createBrowserRouter([
  { path: '/', element: <ApplyPage /> },
  { path: '/status/:id', element: <StatusPage /> },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);


