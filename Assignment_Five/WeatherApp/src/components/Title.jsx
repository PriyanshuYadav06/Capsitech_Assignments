import React from 'react'
export default function Title(props){
    const {text,style}=props;
  return (
    <h1 style={style}>{text}</h1>
  )
}
