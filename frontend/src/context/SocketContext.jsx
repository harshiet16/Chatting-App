import { createContext, useState, useEffect, useContext } from "react";
import { useAuthContext } from "./AuthContext";
import io from "socket.io-client";

const SocketContext = createContext();

export const useSocketContext = () => {
	return useContext(SocketContext);
};

export const SocketContextProvider = ({ children }) => {
	const [socket, setSocket] = useState(null);
	const [onlineUsers, setOnlineUsers] = useState([]);
	const [typingUsers, setTypingUsers] = useState([]); // Array of user IDs currently typing
	const { authUser } = useAuthContext();

	useEffect(() => {
		if (authUser) {
			const socketUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";
			const socket = io(socketUrl, {
				query: {
					userId: authUser._id,
				},
			});

			setSocket(socket);

			// socket.on() is used to listen to the events. can be used both on client and server side
			socket.on("getOnlineUsers", (users) => {
				setOnlineUsers(users);
			});

			socket.on("typing", ({ senderId }) => {
				setTypingUsers((prev) => [...new Set([...prev, senderId])]);
			});

			socket.on("stopTyping", ({ senderId }) => {
				setTypingUsers((prev) => prev.filter((id) => id !== senderId));
			});

			return () => socket.close();
		} else {
			if (socket) {
				socket.close();
				setSocket(null);
			}
		}
	}, [authUser]);

	return (
		<SocketContext.Provider value={{ socket, onlineUsers, typingUsers }}>{children}</SocketContext.Provider>
	);
};
