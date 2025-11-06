'use client'

import { useState, useRef, useEffect } from 'react'
import styles from './page.module.css'

interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Xin chào! Tôi có thể giúp gì cho bạn?',
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [username, setUsername] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username.trim()) {
      setIsLoggedIn(true)
    }
  }

  const generateBotResponse = (userMessage: string): string => {
    const responses = [
      'Thật thú vị! Hãy nói thêm về điều đó.',
      'Tôi hiểu rồi. Bạn có câu hỏi gì không?',
      'Điều đó nghe có vẻ hay đấy!',
      'Cảm ơn bạn đã chia sẻ với tôi.',
      'Rất vui được trò chuyện với bạn!',
      'Tôi đồng ý với bạn về điều này.',
      'Hmm, để tôi suy nghĩ về điều đó...',
      'Bạn nghĩ sao về vấn đề này?'
    ]

    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes('xin chào') || lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return `Xin chào ${username}! Rất vui được gặp bạn!`
    }
    if (lowerMessage.includes('cảm ơn') || lowerMessage.includes('thanks')) {
      return 'Không có gì! Tôi luôn sẵn sàng giúp đỡ.'
    }
    if (lowerMessage.includes('tạm biệt') || lowerMessage.includes('bye')) {
      return 'Tạm biệt! Hẹn gặp lại bạn!'
    }

    return responses[Math.floor(Math.random() * responses.length)]
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const newMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, newMessage])
    setInputValue('')

    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now() + 1,
        text: generateBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
    }, 1000)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
  }

  if (!isLoggedIn) {
    return (
      <div className={styles.container}>
        <div className={styles.loginCard}>
          <h1 className={styles.loginTitle}>💬 Chat App</h1>
          <p className={styles.loginSubtitle}>Nhập tên của bạn để bắt đầu</p>
          <form onSubmit={handleLogin} className={styles.loginForm}>
            <input
              type="text"
              placeholder="Tên của bạn..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={styles.loginInput}
              autoFocus
            />
            <button type="submit" className={styles.loginButton}>
              Bắt đầu chat
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.chatContainer}>
        <div className={styles.header}>
          <div className={styles.headerInfo}>
            <div className={styles.avatar}>{username[0].toUpperCase()}</div>
            <div>
              <h2 className={styles.headerTitle}>Chat với Bot</h2>
              <p className={styles.headerSubtitle}>Đang hoạt động</p>
            </div>
          </div>
        </div>

        <div className={styles.messagesContainer}>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`${styles.messageWrapper} ${
                message.sender === 'user' ? styles.userMessageWrapper : styles.botMessageWrapper
              }`}
            >
              <div
                className={`${styles.message} ${
                  message.sender === 'user' ? styles.userMessage : styles.botMessage
                }`}
              >
                <p className={styles.messageText}>{message.text}</p>
                <span className={styles.messageTime}>{formatTime(message.timestamp)}</span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className={styles.inputContainer}>
          <input
            type="text"
            placeholder="Nhập tin nhắn..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className={styles.input}
          />
          <button type="submit" className={styles.sendButton}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>
    </div>
  )
}
