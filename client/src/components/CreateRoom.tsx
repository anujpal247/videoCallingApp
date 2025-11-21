import type React from "react";
import { useContext } from "react";
import { SocketContext } from "../context/ScoketContext";


const CreateRoom: React.FC = () => {

  const socket = useContext(SocketContext);

  const initRoom = () => {
    socket.emit("create-room");
    console.log("new room created", socket);

  }
  return (
    <button 
      onClick={initRoom}
      className="btn btn-secondary"
    >
      Start new meeting in new room
    </button>
  )

}


export default CreateRoom;