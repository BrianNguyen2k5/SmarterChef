'use client';
import React, { useState } from 'react';
import '../styles/Home.css';

// Sidebar Component
function Sidebar({ collapsed, toggleSidebar }: { collapsed: boolean, toggleSidebar: () => void }) {
    return (
        <div className={`left-sidebar${collapsed ? ' collapsed' : ''}`}>
            {/* Menu Icon */}
            <i className="bi bi-list menu-icon" onClick={toggleSidebar}></i>
            
            {/* New Chat */}
            <div className="sidebar__item new-chat">
                <i className="bi bi-plus-circle-fill new-chat-icon" ></i>
                <span className="item__text new-chat-text">New chat</span>
            </div>

            {/* Library */}
            <div className="sidebar__item library">
                <i className="bi bi-image-fill library-icon"></i>
                <span className="item__text library-text">Library</span>
            </div>

            {/* Line */}
            <div className="sidebar-divider" />

            {/* History */}
            <div className="history-title">History</div>
        </div>
    );
}

// MainContent Component
function MainContent({ collapsed }: { collapsed: boolean }) {
    return (
        <div className={`main-content${collapsed ? ' sidebar-collapsed' : ''}`}>
            {/* Title */}
            <div className="main-title">
                <h2>Cooking is fun!</h2>
            </div>

            {/* Chat Box - ChatGPT Style */}
            <div className="chat-container">
                <div className="input-wrapper">
                    {/* Top Section - Input Area */}
                    <div className="input-container">
                        <div
                            className="input-content"
                            contentEditable="true"
                            role="textbox"
                            aria-multiline="true"
                            suppressContentEditableWarning={true}
                        >
                            {/* Người dùng gõ văn bản vào đây */}
                        </div>
                    </div>

                    {/* Bottom Section - Toolbar with Icons */}
                    <div className="toolbar-container">
                        {/* Left Icons */}
                        <div className="left-icons">
                            <i className="bi bi-link-45deg toolbar-icon link-icon"></i>
                        </div>

                        {/* Right Icons */}
                        <div className="right-icons">
                            <i className='bi bi-camera toolbar-icon camera-icon'></i>
                            <i className='bi bi-mic toolbar-icon mic-icon'></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Main App Layout Component
export default function Main() {
    const [collapsed, setCollapsed] = useState(false);

    const toggleSidebar = () => setCollapsed(c => !c);

    return (
        <div className="app-container">
            {/* <Header /> */}
            <Sidebar collapsed={collapsed} toggleSidebar={toggleSidebar} />
            <MainContent collapsed={collapsed} />
        </div>
    );
}