import React from 'react';
import { BiLogoHtml5, BiLogoAndroid, BiBuilding } from 'react-icons/bi';
import img1 from '../assets/webdeveloment.jpg';
import img2 from '../assets/appdevelopment.jpg';
import img3 from '../assets/uiux.jpg'
import './card.css'
const course = [
  {
    title: 'Web Development',
    img:img1
  },
  {
    title: 'App Development',
    duration: '2 Hours',
    img:img2
  },
  {
    title: 'UX & UI',
    duration: '2 Hours',
  img:img3
  },
];

function Card() {
  return (
    <div className="card--container">
      {course.map((item, index) => (
        <div className="card" key={index}>
          <div className="card--cover">
            <img src={item.img} alt='image'/>
          </div>
          <div className="card--title">
            <h2>{item.title}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Card;
