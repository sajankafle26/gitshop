import React, { useEffect, useState } from 'react'
import { Col, Container, ListGroup, Row } from 'react-bootstrap'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
// import required modules
import { Pagination } from 'swiper/modules';
import { Link } from 'react-router-dom';

function Home() {
    let [category, setCategory] = useState([])
     let [product, setProduct] = useState([])
    useEffect(()=>{
        fetch('https://fakestoreapi.com/products/categories')
        .then(res=>res.json())
        .then(json=>setCategory(json))
         fetch('https://fakestoreapi.com/products/')
        .then(res=>res.json())
        .then(json=>setProduct(json))
    },[])
  return (
    <>
    <Container>
        <Row>
            <Col lg={3}>
             <ListGroup>
                {category.map(a=>(
                     <ListGroup.Item key={a}>{a}</ListGroup.Item>
                ))}
    </ListGroup>
            </Col>
            <Col lg={9}>
            <Swiper
        slidesPerView={1}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
            <img className='w-100' src="https://img.lazcdn.com/us/domino/99b8d497-d484-4362-8693-df1b78bb6a38_NP-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-100' src="https://img.lazcdn.com/us/domino/99b8d497-d484-4362-8693-df1b78bb6a38_NP-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-100' src="https://img.lazcdn.com/us/domino/99b8d497-d484-4362-8693-df1b78bb6a38_NP-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" />
        </SwiperSlide>
         <SwiperSlide>
            <img className='w-100' src="https://img.lazcdn.com/us/domino/99b8d497-d484-4362-8693-df1b78bb6a38_NP-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" />
        </SwiperSlide>
         <SwiperSlide>
            <img className='w-100' src="https://img.lazcdn.com/us/domino/99b8d497-d484-4362-8693-df1b78bb6a38_NP-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" />
        </SwiperSlide>
      </Swiper>
            </Col>
        </Row>
        <h2 className='py-2 fw-bold'>ALl Products</h2>
        <Row>
            {product.map(p=>(
                <Col lg={3} key={p.id} className="mb-4">
                    <div className="border p-3 h-100">  
                        <Link to={`/product/${p.id}`}>
                        <img src={p.image} alt={p.title} className="w-100" style={{height: '200px', objectFit: 'contain'}} />
                        <h5 className="mt-3">{p.title.substring(0,20)}...</h5>
                        <p className="fw-bold">${p.price}</p>  
                        </Link> 
                    </div>
                </Col>
            ))}
        </Row>
    </Container>
    </>
  )
}

export default Home