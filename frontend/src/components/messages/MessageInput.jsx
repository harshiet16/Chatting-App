import { useSocketContext } from "../../context/SocketContext";
import { useAuthContext } from "../../context/AuthContext";
import useConversation from "../../zustand/useConversation";
import EmojiPicker from "emoji-picker-react";
import { BsEmojiSmile } from "react-icons/bs";
import useSendMessage from "../../hooks/useSendMessage";

const MessageInput = () => {
	const [message, setMessage] = useState("");
	const [showEmojiPicker, setShowEmojiPicker] = useState(false);
	const { loading, sendMessage } = useSendMessage();
	const { socket } = useSocketContext();
	const { authUser } = useAuthContext();
	const { selectedConversation } = useConversation();

	const handleTyping = (e) => {
		setMessage(e.target.value);

		if (!socket) return;

		socket.emit("typing", {
			senderId: authUser._id,
			receiverId: selectedConversation._id,
		});

		// Debounce stop typing
		if (window.typingTimeout) clearTimeout(window.typingTimeout);
		window.typingTimeout = setTimeout(() => {
			socket.emit("stopTyping", {
				senderId: authUser._id,
				receiverId: selectedConversation._id,
			});
		}, 2000);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!message) return;

		if (socket) {
			socket.emit("stopTyping", {
				senderId: authUser._id,
				receiverId: selectedConversation._id,
			});
		}

		await sendMessage(message);
		setMessage("");
		setShowEmojiPicker(false);
	};

	const onEmojiClick = (emojiObject) => {
		setMessage((prev) => prev + emojiObject.emoji);
	};

	return (
		<form className='px-4 my-3 relative' onSubmit={handleSubmit}>
			{showEmojiPicker && (
				<div className='absolute bottom-16 start-0 z-50'>
					<EmojiPicker onEmojiClick={onEmojiClick} theme='dark' />
				</div>
			)}
			<div className='w-full relative'>
				<button
					type='button'
					className='absolute inset-y-0 start-0 flex items-center ps-3'
					onClick={() => setShowEmojiPicker(!showEmojiPicker)}
				>
					<BsEmojiSmile className='text-gray-400 hover:text-white transition-colors' />
				</button>
				<input
					type='text'
					className='border text-sm rounded-lg block w-full p-2.5 ps-10  bg-gray-700 border-gray-600 text-white'
					placeholder='Send a message'
					value={message}
					onChange={handleTyping}
				/>
				<button type='submit' className='absolute inset-y-0 end-0 flex items-center pe-3'>
					{loading ? <div className='loading loading-spinner'></div> : <BsSend />}
				</button>
			</div>
		</form>
	);
};
export default MessageInput;

// STARTER CODE SNIPPET
// import { BsSend } from "react-icons/bs";

// const MessageInput = () => {
// 	return (
// 		<form className='px-4 my-3'>
// 			<div className='w-full'>
// 				<input
// 					type='text'
// 					className='border text-sm rounded-lg block w-full p-2.5  bg-gray-700 border-gray-600 text-white'
// 					placeholder='Send a message'
// 				/>
// 				<button type='submit' className='absolute inset-y-0 end-0 flex items-center pe-3'>
// 					<BsSend />
// 				</button>
// 			</div>
// 		</form>
// 	);
// };
// export default MessageInput;
