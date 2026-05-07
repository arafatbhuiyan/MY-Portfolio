import React from 'react';
import { NavLink } from 'react-router';
import Navbar from '../../Component/Navbar';
import Home from '../Home/Home';
import About from '../About/About';
import Skill from '../Skill/Skill';
import Education from '../Education/Education';
import Project from '../Project/Project';

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Home></Home>
            <About></About>
            <Skill></Skill>
            <Education></Education>
            <Project></Project>
        </div>
    );
};

export default Root;