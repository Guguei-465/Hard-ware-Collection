import React from 'react'
import { Carousel } from 'react-bootstrap'

const carousel = ({}) =>{
function carousel() {
  return (
    <carousel>
        featuredHardware.map(hardware)=>(
          <carousel.Item key = {hardware.id}>
            <img
            className=''
            src={'https://ryacksonfungo.alwaysdata.net/static/images/{hardware.product_photo'}
            alt = {hardware.product_name}
            style={{maxHeight : "500px" , objectFit : "cover"}}
            />

         
          <carousel className="Caption">
            <h4> {hardware.product_name}</h4>
            <p>${hardware.product_cost}</p>

          </carousel>
           </carousel.Item>
        )

    </carousel>
  );
}
}

export default carousel
