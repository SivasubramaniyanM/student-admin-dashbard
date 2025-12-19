import React from 'react'
import ContentHeader from './contentHeader'
import Card from './card'
import Teacherlist from '../teacher/teacherlist'
import '../style/content.css'


function Content() {
  return (
    <div className='content'>
   
      <ContentHeader/>
      <Card/>
      <Teacherlist/>
     
    </div>
  )
}

export default Content
