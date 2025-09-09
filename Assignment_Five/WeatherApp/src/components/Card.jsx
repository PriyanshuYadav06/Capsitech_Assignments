import React from 'react'
import './Card.css'
export default function Card(props) {
    const{src,text,info}=props;
  return (
    <div className='InformationCon'>
      <img src={src} alt="" />
      <div className='spanCon'>
        <h3>{info}</h3>
        <span>{text}</span>
      </div>
    </div>
  )
}
