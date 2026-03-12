import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/home/Home';
import Notfound from './pages/not-found/Notfound';
import RootLayout from './components/RootLayout';


export default function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <Home />
        },
    {

      path: '*',
      element: <Notfound />
    }

      ]
    }
    
  ]);
  return <RouterProvider router={router} />;
}
