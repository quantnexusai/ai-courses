'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { demoConversations, demoMessages } from '@/lib/demo-data'
import { Send, MessageSquare } from 'lucide-react'

export default function MessagesPage() {
  const { profile } = useAuth()
  const [activeConvo, setActiveConvo] = useState(demoConversations[0]?.id || null)
  const [newMessage, setNewMessage] = useState('')

  const conversations = demoConversations
  const activeMessages = demoMessages.filter(m => m.conversation_id === activeConvo)
  const activeConversation = conversations.find(c => c.id === activeConvo)
  const otherParticipant = activeConversation?.participant_profiles?.find(p => p.id !== profile?.id)

  const handleSend = () => {
    if (!newMessage.trim()) return
    setNewMessage('')
  }

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-hero-sm text-ink-900 mb-1">Messages</h1>
      <p className="font-body text-ink-400 mb-8">Direct conversations with instructors and students</p>

      <div className="bg-white border border-canvas-300 rounded-sm overflow-hidden flex" style={{ height: '500px' }}>
        {/* Conversation list */}
        <div className="w-72 border-r border-canvas-300 flex flex-col">
          <div className="p-3 border-b border-canvas-300">
            <h3 className="font-body text-sm font-semibold text-ink-700">Conversations</h3>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map(convo => {
              const other = convo.participant_profiles?.find(p => p.id !== profile?.id)
              return (
                <button key={convo.id} onClick={() => setActiveConvo(convo.id)} className={`w-full text-left p-3 border-b border-canvas-200 transition-colors ${activeConvo === convo.id ? 'bg-foundation-50' : 'hover:bg-canvas-100'}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-parchment-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-body text-xs font-semibold text-parchment-700">{other?.first_name?.[0]}{other?.last_name?.[0]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <p className="font-body text-sm font-medium text-ink-800 truncate">{other?.full_name}</p>
                        {convo.unread_count > 0 && (
                          <span className="w-5 h-5 bg-catalyst-500 rounded-full flex items-center justify-center">
                            <span className="font-body text-[10px] text-white font-semibold">{convo.unread_count}</span>
                          </span>
                        )}
                      </div>
                      <p className="font-body text-xs text-ink-400 truncate">{convo.last_message}</p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Message thread */}
        <div className="flex-1 flex flex-col">
          {activeConvo ? (
            <>
              <div className="p-4 border-b border-canvas-300 flex items-center gap-3">
                <div className="w-8 h-8 bg-parchment-200 rounded-full flex items-center justify-center">
                  <span className="font-body text-xs font-semibold text-parchment-700">{otherParticipant?.first_name?.[0]}{otherParticipant?.last_name?.[0]}</span>
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-ink-800">{otherParticipant?.full_name}</p>
                  <p className="font-body text-xs text-ink-400">{otherParticipant?.role}</p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-canvas-50">
                {activeMessages.map(msg => (
                  <div key={msg.id} className={`flex ${msg.sender_id === profile?.id ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] p-3 rounded-sm ${msg.sender_id === profile?.id ? 'bg-foundation-600 text-white' : 'bg-white border border-canvas-300'}`}>
                      <p className={`font-body text-sm leading-relaxed ${msg.sender_id === profile?.id ? 'text-white' : 'text-ink-700'}`}>{msg.body}</p>
                      <p className={`font-body text-[10px] mt-1 ${msg.sender_id === profile?.id ? 'text-foundation-200' : 'text-ink-400'}`}>
                        {new Date(msg.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 border-t border-canvas-300 flex gap-2">
                <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder="Type a message..." className="input flex-1" />
                <button onClick={handleSend} className="btn-foundation px-4">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageSquare className="w-8 h-8 text-ink-300 mx-auto mb-3" />
                <p className="font-body text-sm text-ink-400">Select a conversation</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
