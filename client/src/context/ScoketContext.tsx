import  SocketIoclient from 'socket.io-client';

import { createContext } from 'react';

const WS_SERVER_URL = 'http://localhost:4001';

export const socket = SocketIoclient(WS_SERVER_URL);

export const SocketContext = createContext(socket);


export default function SocketProvider({ children }: { children: React.ReactNode }) {
  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
}