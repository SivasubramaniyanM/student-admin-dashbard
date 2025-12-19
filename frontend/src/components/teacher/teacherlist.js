import React from 'react'
import './teacherlist.css'
import Image1 from '../assets/sivajpg.jpg';
import Image2 from '../assets/siva1.jpg';
import Image3 from '../assets/siva2.jpg';
import Image4 from '../assets/siva3.jpg';
const teachers=[
    {
        image:Image1,
        name:'Prof. andrews',
        duraration:'10 Hours ',
        cost:'10000',
    },
    {
      image:Image2,
      name:'Prof. yashiw',
      duraration:'15 Hours ',
      cost:'5000',
  },
  {
    image:Image3,
    name:'Prof. brucespk',
    duraration:'20 Hours ',
    cost:'100000',
},
{
  image:Image4,
  name:'Prof.majistic',
  duraration:'25 Hours ',
  cost:'150000',
},
]
function teacherlist() {
  return (
    <div className='teacher--list'>
      <div className='list--header'>
        <h1>Professor List</h1>
        <select>
          <option value="english">English</option>
          <option value="Science">Science</option>
          {/* <option value="english">English</option> */}

        </select>
      </div>
      <div className='list--container'>
        {teachers.map(teacher=>{
          return(
          <div className='list'>
            <div className='teacher--detail'>
            <img src={teacher.image} alt={teacher.name}/>
            <h2>{teacher.name}</h2>
            </div>
            <span>{teacher.duraration}</span>
            <span>${teacher.cost}/hr</span>
            <span className='teacher--todo'>:</span>
          </div>
          )
        })}
      </div>
    </div>
  )
}

export default teacherlist
