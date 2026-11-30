import { useState } from 'react'
import toast from 'react-hot-toast'
import { Trash2, Mail, Eye, EyeOff, MessageSquare } from 'lucide-react'
import { useApi } from '../hooks/useApi'
import { contactApi } from '../services/api'
import { PageLoader, ConfirmModal, EmptyState } from '../components/ui'

function timeAgo(dateStr) {
  if (!dateStr) return ''
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export default function Messages() {
  const { data: messages, loading, refetch } = useApi(contactApi.getAll)
  const [selected, setSelected] = useState(null)
  const [deleteId, setDeleteId] = useState(null)

  const handleRead = async (msg) => {
    setSelected(msg)
    if (!msg.isRead) {
      try { await contactApi.markAsRead(msg.id); refetch() } catch {}
    }
  }

  const handleDelete = async () => {
    try {
      await contactApi.delete(deleteId)
      toast.success('Message deleted')
      setDeleteId(null)
      if (selected?.id === deleteId) setSelected(null)
      refetch()
    } catch { toast.error('Delete failed') }
  }

  if (loading) return <PageLoader />

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-400">{messages?.length ?? 0} message(s) • {messages?.filter(m => !m.isRead).length ?? 0} unread</p>

      {!messages?.length ? (
        <EmptyState icon={MessageSquare} title="No messages yet" description="Messages from your portfolio contact form will appear here" />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[calc(100vh-180px)]">
          {/* List */}
          <div className="card p-0 overflow-auto">
            {messages.map(m => (
              <button
                key={m.id}
                onClick={() => handleRead(m)}
                className={`w-full text-left p-4 border-b border-white/5 hover:bg-white/5 transition-colors ${selected?.id === m.id ? 'bg-accent/5' : ''}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {!m.isRead && <span className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />}
                      <p className={`text-sm truncate ${m.isRead ? 'text-gray-300' : 'text-white font-medium'}`}>{m.name}</p>
                    </div>
                    <p className="text-xs text-gray-500 truncate mt-0.5">{m.subject || m.message.substring(0, 40)}...</p>
                  </div>
                  <span className="text-[10px] text-gray-600 flex-shrink-0">{timeAgo(m.createdAt)}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Detail */}
          <div className="lg:col-span-2 card overflow-auto">
            {selected ? (
              <div>
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="font-semibold text-white text-lg">{selected.subject || 'No Subject'}</h3>
                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-400">
                      <span className="flex items-center gap-1"><Mail size={13}/>{selected.name}</span>
                      <span className="text-gray-600">•</span>
                      <span>{selected.email}</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-0.5">{new Date(selected.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className={`badge ${selected.isRead ? 'bg-gray-500/10 text-gray-400' : 'bg-blue-500/10 text-blue-400'}`}>
                      {selected.isRead ? <><EyeOff size={11} className="mr-1"/>Read</> : <><Eye size={11} className="mr-1"/>Unread</>}
                    </span>
                    <button onClick={() => setDeleteId(selected.id)} className="btn-danger py-1 px-2.5 text-xs"><Trash2 size={12}/></button>
                  </div>
                </div>
                <div className="bg-dark-300 rounded-lg p-4">
                  <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                </div>
                <div className="mt-4">
                  <a
                    href={`mailto:${selected.email}?subject=Re: ${selected.subject || 'Your message'}`}
                    className="btn-primary inline-flex"
                  >
                    <Mail size={14}/> Reply via Email
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <MessageSquare size={40} className="text-gray-600 mb-3" />
                <p className="text-gray-400">Select a message to read</p>
              </div>
            )}
          </div>
        </div>
      )}

      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete}
        title="Delete Message" message="Permanently delete this message?" />
    </div>
  )
}
