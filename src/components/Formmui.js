import { Box, Button, Container, TextField, Typography } from '@mui/material'


const Formmui = () => {
    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Typography variant='h5'> Contact Form</Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2' }}>

                    <TextField label='Name' variant='outlined' /> 
                    <TextField label='Email' variant='outlined' /> 
                    <TextField label='Message' multiline rows={4} variant='outlined' />
                    <br/>
                    <Button variant='contained' color='error'>Send</Button>
                </Box>
            </Container>
       
    )
}

export default Formmui
