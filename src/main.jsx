import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Pages/Root/Root.jsx';
import Home from './Pages/Home/Home.jsx';
import About from './Pages/About/About.jsx';
import Education from './Pages/Education/Education.jsx';
import Skill from './Pages/Skill/Skill.jsx';
import Project from './Pages/Project/Project.jsx';
import Contact from './Pages/Contact/Contact.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
      {
        index: true,
        Component:Home,
      },
      {
        path:"/about",
        Component:About,
      },
      {
        path:"/education",
        Component:Education
      },
      {
        path:"/skill",
        Component:Skill
      },
      {
        path:"/project",
        Component:Project
      },
      {
        path:"/contact",
        Component:Contact
      }
      
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
