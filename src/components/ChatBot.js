import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown'; // Import ReactMarkdown for better Markdown rendering

let GoogleGenerativeAI;
let geminiAvailable = false;

// Try to import the Google Generative AI SDK
try {
  ({ GoogleGenerativeAI } = require("@google/generative-ai"));
  geminiAvailable = true;
} catch (e) {
  console.warn("Google Generative AI SDK not available:", e);
  // Set a fallback to prevent build errors
  GoogleGenerativeAI = null;
  geminiAvailable = false;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your digital assistant. How can I help you today?",
      sender: 'bot'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const [shouldShowChatBot, setShouldShowChatBot] = useState(true); // Always show chatbot, but disable functionality if API key is missing

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Check if Gemini is available and API key is present
    const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
    const nodeEnv = process.env.NODE_ENV;
    
    console.log("Environment:", nodeEnv); // Debug log
    console.log("API Key present:", !!apiKey); // Debug log
    
    if (!geminiAvailable) {
      console.warn("Gemini SDK is not available. Chatbot will have limited functionality.");
    } else if (!apiKey) {
      console.warn("API key is missing. Chatbot will have limited functionality.");
    }
  }, []);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user'
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Check if Gemini AI is available and API key is present
    const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
    if (!geminiAvailable || !apiKey) {
      const errorMessage = {
        id: messages.length + 2,
        text: "Sorry, the AI assistant is currently unavailable. Please contact Muhammad Tahir directly.",
        sender: 'bot'
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsLoading(false);
      return;
    }

    try {
      // Initialize Gemini AI with API key
      console.log("API Key present:", !!apiKey); // Debug log
      
      if (!apiKey) {
        throw new Error('API key is missing. Please check environment configuration.');
      }
      
      // Test if the API key is valid by attempting to initialize the model
      const genAI = new GoogleGenerativeAI(apiKey);
      
      // Prepare context for the AI
      const context = `You are a professional digital marketing assistant for Muhammad Tahir, also known as TahirDevs. 
      Muhammad Tahir is a Content Marketing Strategist & SEO Specialist with expertise in:
      1. Content Strategy and Creation
      2. SEO Optimization (technical SEO, keyword research)
      3. Link Building
      4. Digital Marketing
      5. Analytics & Reporting using Google Analytics and Search Console
      6. Experience working with premium websites like Forbes.com
      7. Collaborations with RTEETECH and Awisee.com digital marketing agencies
      8. Role as Founder & CEO of MA Digital Marketing Agency
      
      Please provide helpful, concise responses about Muhammad Tahir's services and expertise. 
      Do not make up information that isn't provided above.
      If asked about topics outside of digital marketing, politely redirect to your areas of expertise.
      Keep responses professional and focused on how Muhammad Tahir can help businesses with their digital marketing needs.`;
      
      // Use the correct model name for Gemini API v1beta
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      // Format conversation history for the model
      const chatHistory = messages.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));
      
      // Start chat session with history
      const chat = model.startChat({
        history: [
          {
            role: "user",
            parts: [{ text: context }]
          },
          {
            role: "model",
            parts: [{ text: "Understood. I'm ready to assist as Muhammad Tahir's digital marketing assistant." }]
          },
          ...chatHistory
        ],
        generationConfig: {
          maxOutputTokens: 1000,
        },
      });
      
      // Get response from Gemini
      const result = await chat.sendMessage(inputValue);
      const response = await result.response;
      const text = response.text();
      
      const botResponse = {
        id: messages.length + 2,
        text: text,
        sender: 'bot'
      };
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    } catch (error) {
      console.error("Error with Gemini API:", error);
      let errorMessageText = "Sorry, I'm having trouble connecting. Please try again later.";
      
      // Provide more specific error messages
      if (error.message && error.message.includes("API_KEY")) {
        errorMessageText = "The API key appears to be invalid or unauthorized. Please check the key configuration.";
      } else if (error.message) {
        errorMessageText = `Sorry, I encountered an error: ${error.message}`;
      }
      
      const errorMessage = {
        id: messages.length + 2,
        text: errorMessageText,
        sender: 'bot'
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="w-80 h-96 bg-[#1e2024] rounded-lg shadow-lg border border-[#333] flex flex-col">
          {/* Chat Header */}
          <div className="bg-[#23272b] p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="text-white font-titleFont font-bold">TahirDevs Assistant</h3>
            <button 
              onClick={toggleChat}
              className="text-gray-400 hover:text-white transition-colors"
            >
              &#x2715;
            </button>
          </div>
          
          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-[#1a1c20]">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`mb-4 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}
              >
                <div
                  className={`inline-block p-3 rounded-lg max-w-[80%] ${
                    message.sender === 'user'
                      ? 'bg-designColor text-white rounded-br-none'
                      : 'bg-[#2d3035] text-gray-200 rounded-bl-none'
                  }`}
                >
                  {/* Use ReactMarkdown to render Markdown content from Gemini API */}
                  <ReactMarkdown>{message.text}</ReactMarkdown>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="mb-4 text-left">
                <div className="inline-block p-3 rounded-lg bg-[#2d3035] text-gray-200 rounded-bl-none">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          {/* Chat Input */}
          <form onSubmit={handleSubmit} className="p-4 border-t border-[#333]">
            <div className="flex">
              <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Type your message..."
                className="flex-1 bg-[#2d3035] text-white rounded-l-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-designColor"
              />
              <button
                type="submit"
                className="bg-designColor text-white px-4 py-2 rounded-r-lg hover:bg-[#ff014f] transition-colors"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button
          onClick={toggleChat}
          className="w-14 h-14 bg-designColor rounded-full flex items-center justify-center text-white hover:bg-[#ff014f] transition-colors shadow-lg"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default ChatBot;