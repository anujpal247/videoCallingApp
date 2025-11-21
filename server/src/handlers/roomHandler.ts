import { Socket } from 'socket.io';
import { v4 as UUIDv4 } from 'uuid';

const roomHandler = (socket: Socket) => {

  const createRoom = () => {
    // unique room id
    const roomId = UUIDv4();
    socket.join(roomId);
    socket.emit('room-created', { roomId });
    console.log('new room created', roomId);
  };

  const joinedRoom = ({roomId}: {roomId: string}) => {
    console.log('new user joined the room', roomId);
  };

  // when client emit an event to create room and join room we will call above functions

  socket.on('create-room', createRoom);
  socket.on('joined-room', joinedRoom);

};

export default roomHandler;
