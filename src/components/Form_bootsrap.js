import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Container, Form } from 'react-bootstrap';

const Formbootsrap = () => {
    return (
        <div>
            <Container style={{ maxWidth: '500px' }}>
                <h3>Contact Form</h3>
                <Form >
                    <Form.Group className='mb-3' >
                        <Form.Label>Name</Form.Label>
                        <Form.Control type='text' placeholder='enter your name'></Form.Control>
                    </Form.Group>
                </Form>
                <Form >
                    <Form.Group className='mb-3' >
                        <Form.Label>Phone</Form.Label>
                        <Form.Control type='number' placeholder='enter your Phone'></Form.Control>
                    </Form.Group>
                    <Button variant='primary'>Send</Button>
                </Form>
            </Container>
        </div>
    )
}

export default Formbootsrap
