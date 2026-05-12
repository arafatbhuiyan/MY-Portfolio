import React from 'react';
import { NavLink } from 'react-router';
import Navbar from '../../Component/Navbar';
import Home from '../Home/Home';
import About from '../About/About';
import Skill from '../Skill/Skill';
import Education from '../Education/Education';
import Project from '../Project/Project';
import Contact from '../Contact/Contact';
import Footer from '../../Component/Footer/Footer';

import { useLocation } from 'react-router';

const Root = () => {
    const location = useLocation();

    React.useEffect(() => {
        const path = location.pathname.replace("/", "");
        const element = document.getElementById(path || "home");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    }, [location]);

    return (
        <div>
            <Navbar></Navbar>
            <Home></Home>
            <About></About>
            <Skill></Skill>
            <Education></Education>
            <Project></Project>
            <Contact></Contact>
            <Footer></Footer>
        </div>
    );
};

export default Root;