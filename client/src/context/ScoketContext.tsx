import  SocketIoclient, { Socket } from 'socket.io-client';

import { createContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


const WS_SERVER_URL = 'http://localhost:4001';

const socket = SocketIoclient(WS_SERVER_URL);

export const SocketContext = createContext<Socket>(socket);

export default function SocketProvider({ children }: { children: React.ReactNode }) {

  const navigate = useNavigate(); 

  useEffect(() => {
    const enterRoom = ({roomId}: {roomId: string}) => {
      navigate(`/room/${roomId}`);
    }

    socket.on("room-created", enterRoom);
  }, [])

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
}