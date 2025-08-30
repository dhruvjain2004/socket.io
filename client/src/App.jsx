import React, { useEffect } from 'react'
import {io} from 'socket.io-client'
import {Container} from '@mui/material';

const App = () => {
  const socket = io('http://localhost:3000');

  const sumbitevent = (e) => {
    e.preventDefault();
    const message = e.target.elements.message.value;
    socket.emit("message", message);
  };

  useEffect(()=>{
    socket.on('connect', () => {
      console.log('Connected to server', socket.id);
    }); 

    socket.on("message",(data)=>{
      console.log(data);
      //io.emit("message", data);
    })
    socket.on('disconnect', () => {
      console.log('Disconnected from server', socket.id);
    });

    socket.on("welcome",(s)=>{
      console.log(s);
      
    })

    return ()=>{
      socket.disconnect();
    }

  }, []);

  return <Container maxWidth="sm"> 
    <Typography variant="h1" component="div" gutterBottom>
    welcome to socket.io
    </Typography>

    <form action="" onsumbit={sumbitevent}>
      <TextField label="Message" variant="outlined" fullWidth />
      <Button type="submit" variant="contained" color="primary">
        Send
      </Button>
    </form>
  </Container>;
}

export default App