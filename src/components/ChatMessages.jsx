 import { useRef, useEffect } from 'react'
 import { ChatMessage } from './ChatMessage';
 import './ChatMessages.css'
 
 export function ChatMessages({chatMessages}){
        const chatMessagesRef =  useRef(null);
        const containerElem = chatMessagesRef.current;
        if(containerElem) {
          containerElem.scrollTop = containerElem.scrollHeight;
        } 
        useEffect(() => {
          
        },[chatMessages]);

      return (
        <div className="chat-messages-cnt"
        ref= {chatMessagesRef}>
      {chatMessages.map((chat) => {
        return (
          <ChatMessage
            message={chat.message}
            sender={chat.sender}
            key = {chat.id}
          />
         );
      })}
    </div>
    );
   }