import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import './ChatInput.css'


export function ChatInput({chatMessages, setChatMessages}){
        const[inputText, setInputText] = useState('');

          function SaveInputText(event){
            setInputText(event.target.value);
          }

            function SendMessage(){

              const newChatMessages =  [
          ...chatMessages,
          {
            message: inputText,
            sender: 'user',
            id: crypto.randomUUID()
          }
        ];

              setChatMessages(newChatMessages);

           const response = Chatbot.getResponse(inputText);           
              setChatMessages([
              ...newChatMessages,
              {
                message: response,
                sender: 'bot',
                id: crypto.randomUUID()
              }
            ]);

            setInputText('');
            }
               function handleKeyDown(event) {
          if (event.key === 'Enter') {
            SendMessage();
          }else if(event.key === 'Escape'){
            setInputText('');
          }
        }


        return (
          <div className="chat-input-cnt">
            <input
            className="chat-input"
              placeholder="Send a mesage to chatbot"
              size="30" 
              onChange={SaveInputText}
              onKeyDown={handleKeyDown}
              value={inputText}
              />
            <button
            className="send-button"
            onClick={SendMessage}
            >send</button>
          </div>
        );
      }