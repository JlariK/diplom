import React, { useEffect, useState } from 'react';
import { Button, Card, Col, Container, Row } from 'react-bootstrap';
import Image from 'react-bootstrap/Image'
import bigStar from '../assets/bigStar.png'
import {useParams} from 'react-router-dom'
import { fetchOneDevice } from '../http/deviceAPI';

const DevicePage  = () => {
    const [device, setDevice] = useState({info: []})
    const {id} = useParams()

    useEffect(() => {
        fetchOneDevice(id).then(data => setDevice(data))
    }, [])

    /*
    const device = {id:1, name: 'Iphone 16 pro', price: 2700, rating: 5, img:`https://th.bing.com/th/id/OIP.k1o6hfVxnbgyuiYFTBVkCgHaEr?w=256&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.1&pid=1.7&rm=3&ucfimg=1`}
    const description = [
        {id:1, title:'Оперативная память', description: '8 ГБ'},
        {id:2, title:'Камера(основная)', description: '48МП + 48МП + 12МП'},
        {id:3, title:'Процессор', description: 'Apple A18 pro'},
        {id:4, title:'Вес', description: '199 граммов'},
        {id:5, title:'Аккамулятор', description: '3582мАч'}, 
    ]
    */
    return (
        <Container className='mt-3'>
            <Row>
                 <Col md={4}>
                    <Image width={300} height={300} src={process.env.REACT_APP_API_URL + device.img}/>
                </Col>
                <Col md={4}>
                    <Row className='d-flex flex-column align-items-center'>
                        <h2>{device.name}</h2>
                        <div
                        className='d-flex align-items-center justify-content-center'
                        style={{background: `url(${bigStar}) no-repeat center center`, width:250, height:250, backgroundSize: 'cover', fontSize: 70}}
                        >
                            {device.rating}
                        </div>
                    </Row>
                </Col>
                <Col md={4}>
                    <Card
                        className='d-flex align-items-center justify-content-center'
                        style={{width:300, height:300, fontSize: 32, border: '5px solid lightgray'}}
                    >
                        <h3>{device.price} рублей</h3>
                        <Button variant={'outline-dark'}>Добавить в корзину</Button>
                    </Card>
                </Col>
            </Row>
            <Row className='d-flex flex-column mt-5'>
                <h1>Характеристики</h1>
                {device.info.map((info, index) =>
                    <Row key={info.id} style={{background: index % 2 === 0 ? 'lightgray' : 'transparent', padding:3}}>
                        {info.title}: {info.description}
                    </Row>
                )}
            </Row>
        </Container>
    );
};

export default DevicePage;