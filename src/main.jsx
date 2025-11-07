import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import UserLayout from './page/user/UserLayout.jsx';
import LandingPage from './page/user/LandingPage.jsx';
import Listing from './page/user/Listing.jsx';
import About from './page/user/About.jsx';
import Contact from './page/user/Contact.jsx';

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: '/',
        element: <UserLayout />,
        children: [
          { index: true, element: <LandingPage /> },
          { path: 'listing', element: <Listing /> },
          { path: 'about', element: <About /> },
          { path: 'contact', element: <Contact /> },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode><RouterProvider router={router} /></StrictMode>
);