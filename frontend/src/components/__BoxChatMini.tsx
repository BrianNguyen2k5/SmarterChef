"use client";
import { useState, useRef, useEffect, KeyboardEvent } from "react"
import "../styles/__BoxChatMini.css";

interface Message {
    text: string;
    sender: "user" | "bot"
    image?: boolean;
}

export default function BoxChatMini(){
    // biến chứa hình ảnh
    const logo = "/LogoChefColor1.png"

    const [open, setOpen] = useState(false);

    const [messages, setMessages] = useState<Message[]>([
        { text: "Hey there! Is there anything you need to ask me?", sender: "bot" },
        { text: "I need to find this food in the picture", sender: "user" },
        { text: "", sender: "user", image: true },
        { text: "Here is the result...", sender: "bot" },
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages((prev) => [
            ...prev,
            { text: input, sender: "user" }
        ]);

        setInput("");
        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                { text: "Here is the result...", sender: "bot" }
            ]);
        }, 500);
    };

    const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleSend();
    };

    // Toggle open/close khi click icon hoặc nút X
    const toggleChat = () => setOpen((prev) => !prev);

    return (
        <>
            {/* Icon chat luôn hiện */}
            <div className="chat-icon" onClick={toggleChat}>
                {/* <img src={boxChatMini} alt="hình icon-box-chat" /> */}
                <i className="bi bi-chat-dots icon-comment"></i>
            </div>

            {/* Chat widget */}
            {open && (
                <div className="chat-widget">
                    <div className="chat-header">
                        <div className="header-logo">
                            <span>SmarterChef AI box{" "}</span>
                            <img src={logo} alt="hình logo" />
                        </div>

                        <button className="header-close-btn" onClick={toggleChat}>X</button>
                    </div>

                    <div className="chat-body">
                        <div className="chat-messages">
                            {messages.map((m, idx) =>
                                m.sender === "bot" ? (
                                <div key={idx} className="botMsg">
                                    <span className="dot">&#8226;&nbsp;</span>
                                    {m.text}
                                </div>
                                ) : m.image ? (
                                <div key={idx} className="userMsg userMsgImage">
                                    <div className="image-placeholder"></div>
                                </div>
                                ) : (
                                <div key={idx} className="userMsg">
                                    {m.text}
                                </div>
                                )
                            )}
                            <div ref={messagesEndRef}></div>
                        </div>

                        <div className="chat-input-wrapper">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Enter here..."
                                style={{ marginBottom: 6 }}
                            />

                            <div className="input-nav">
                                <div className="input-icons">
                                    <i className="bi bi-link-45deg toolbar-icon link-icon"></i>
                                </div>

                                <div className="input-icons">
                                    <i className='bi bi-camera toolbar-icon camera-icon'></i>
                                    <i className='bi bi-mic toolbar-icon mic-icon'></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
