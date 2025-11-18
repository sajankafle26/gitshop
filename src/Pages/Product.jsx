import React, { useEffect, useState } from 'react'
import { Container, Row } from 'react-bootstrap'
import { useParams } from 'react-router-dom';

function Product() {
    let { id } = useParams();
    let [product, setProduct] = useState([]);
    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res => res.json())
        .then(json => setProduct(json));
    }, [id]);
  return (
    <>
    <Container>
        <Row>
            <h2>Product Details Page</h2>
            <div>
            <img src={product.image}  width="100px" alt="" />
            </div>
            <h4>{product.title}</h4>
            <p>{product.description}</p>
        </Row>
    </Container>
    </>
  )
}

export default Product