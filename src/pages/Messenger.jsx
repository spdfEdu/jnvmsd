import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Edit3,
  Info,
  Link as LinkIcon,
  Phone,
  Search,
  Send,
  Smile,
  Video,
} from 'lucide-react';
import { useAuth } from '../auth/useAuth';

/* ─── seed contacts ───────────────────────────────────────────────── */
const SEED_CONTACTS = [
  { id: 1, name: 'Mainuddin Hasan', batch: 'Batch 2016', avatar: 'MH', online: true,  unread: 2, lastMsg: 'Did you register for Meet 2026?', lastTime: '10:42 AM', house: 'Nilgiri', directory: '/directory?batch=2016' },
  { id: 2, name: 'Priya Sen',       batch: 'Batch 2018', avatar: 'PS', online: true,  unread: 0, lastMsg: 'The photos look amazing!',         lastTime: '9:15 AM',  house: 'Aravali', directory: '/directory?batch=2018' },
  { id: 3, name: 'Aryan Das',       batch: 'Batch 2020', avatar: 'AD', online: false, unread: 5, lastMsg: 'Miss the canteen samosas 😄',       lastTime: 'Yesterday',house: 'Shivalik', directory: '/directory?batch=2020' },
  { id: 4, name: 'Ria Ghosh',       batch: 'Batch 2019', avatar: 'RG', online: false, unread: 0, lastMsg: 'Happy to reconnect!',              lastTime: 'Mon',      house: 'Udaigiri', directory: '/directory?batch=2019' },
  { id: 5, name: 'Sourav Biswas',   batch: 'Batch 2017', avatar: 'SB', online: true,  unread: 0, lastMsg: "Let's catch up at the reunion.",   lastTime: 'Sun',      house: 'Nilgiri', directory: '/directory?batch=2017' },
];

const SEED_THREADS = {
  1: [
    { id: 1, me: false, text: 'Hey! Great to find you on the alumni network!', time: '10:30 AM' },
    { id: 2, me: true,  text: 'Same here! Which batch are you?', time: '10:31 AM' },
    { id: 3, me: false, text: 'Batch 2016 — you?', time: '10:32 AM' },
    { id: 4, me: true,  text: 'Batch 2016 too! Did you register for Meet 2026?', time: '10:35 AM' },
    { id: 5, me: false, text: 'Did you register for Meet 2026?', time: '10:42 AM' },
  ],
  2: [
    { id: 1, me: false, text: 'The gallery photos from last reunion look amazing!', time: '9:10 AM' },
    { id: 2, me: true,  text: 'Right! The photos look amazing!', time: '9:15 AM' },
  ],
  3: [
    { id: 1, me: false, text: 'Miss the canteen samosas 😄', time: 'Yesterday' },
  ],
  4: [
    { id: 1, me: false, text: 'Happy to reconnect!', time: 'Mon' },
  ],
  5: [
    { id: 1, me: false, text: 'Let\'s catch up at the reunion.', time: 'Sun' },
  ],
};

const HOUSE_COLORS = {
  Aravali: '#60a5fa',
  Nilgiri: '#34d399',
  Shivalik: '#fb923c',
  Udaigiri: '#a78bfa',
};

function AvatarCircle({ initials, size = 44, online = false }) {
  return (
    <span
      className="alumni-chat-avatar"
      style={{ width: size, height: size, fontSize: size < 36 ? '0.72rem' : '0.9rem', flexShrink: 0 }}
      aria-hidden="true"
    >
      {initials}
      {online && <span className="alumni-online-dot" aria-label="Online" />}
    </span>
  );
}

export default function Messenger() {
  const { account: _account } = useAuth();
  const [contacts, setContacts] = useState(SEED_CONTACTS);
  const [threads, setThreads] = useState(SEED_THREADS);
  const [activeId, setActiveId] = useState(null);
  const [search, setSearch] = useState('');
  const [input, setInput] = useState('');
  const [showInfo, setShowInfo] = useState(false);
  const [mobilePane, setMobilePane] = useState('list'); // 'list' | 'chat'
  const threadRef = useRef(null);

  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.batch.toLowerCase().includes(search.toLowerCase())
  );
  const active = contacts.find((c) => c.id === activeId) || null;
  const messages = (activeId && threads[activeId]) || [];

  /* Scroll thread to bottom on new message */
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages.length, activeId]);

  function openChat(contact) {
    setActiveId(contact.id);
    setShowInfo(false);
    setMobilePane('chat');
    // Clear unread
    setContacts((prev) =>
      prev.map((c) => c.id === contact.id ? { ...c, unread: 0 } : c)
    );
  }

  function sendMessage() {
    if (!input.trim() || !activeId) return;
    const newMsg = { id: Date.now(), me: true, text: input.trim(), time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) };
    setThreads((prev) => ({ ...prev, [activeId]: [...(prev[activeId] || []), newMsg] }));
    setContacts((prev) =>
      prev.map((c) => c.id === activeId ? { ...c, lastMsg: input.trim(), lastTime: 'now' } : c)
    );
    setInput('');
  }

  /* ── renders ─────────────────────────────────────────────────── */
  const sidebarContent = (
    <div className="alumni-messenger-sidebar" style={{ padding: '1.25rem' }}>
      {/* Header */}
      <div className="alumni-flex-wrap" style={{ justifyContent: 'space-between' }}>
        <span className="alumni-gradient-title" style={{ fontSize: '1.4rem' }}>Messages</span>
        <button type="button" className="alumni-icon-btn !p-2" aria-label="New message">
          <Edit3 size={18} />
        </button>
      </div>

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <Search size={16} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }} aria-hidden="true" />
        <input
          className="alumni-search-input w-full"
          style={{ paddingLeft: '2.5rem' }}
          placeholder="Search alumni…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search contacts"
        />
      </div>

      {/* Contact list */}
      <div className="alumni-messenger-list" role="list">
        {filtered.length === 0 && (
          <p className="alumni-muted" style={{ fontSize: '0.88rem', textAlign: 'center', padding: '1rem' }}>
            No alumni found
          </p>
        )}
        {filtered.map((contact) => (
          <button
            key={contact.id}
            type="button"
            role="listitem"
            className={`alumni-chat-row ${activeId === contact.id ? 'alumni-chat-row-active' : ''}`}
            onClick={() => openChat(contact)}
            aria-current={activeId === contact.id ? 'true' : undefined}
          >
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <AvatarCircle initials={contact.avatar} size={44} online={contact.online} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-semibold truncate" style={{ fontSize: '0.92rem' }}>{contact.name}</span>
                  <span className="alumni-muted flex-shrink-0" style={{ fontSize: '0.75rem' }}>{contact.lastTime}</span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="alumni-muted truncate" style={{ fontSize: '0.82rem' }}>{contact.lastMsg}</span>
                  {contact.unread > 0 && (
                    <span className="alumni-unread-badge flex-shrink-0">{contact.unread}</span>
                  )}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const chatContent = active ? (
    <div className="alumni-messenger-main">
      {/* Top bar */}
      <div className="alumni-messenger-topbar">
        <div className="alumni-flex-wrap">
          <button
            type="button"
            className="alumni-icon-btn !border-0 !bg-transparent alumni-mobile-only"
            onClick={() => setMobilePane('list')}
            aria-label="Back to contacts"
          >
            <ArrowLeft size={20} />
          </button>
          <AvatarCircle initials={active.avatar} size={40} online={active.online} />
          <div>
            <span className="font-semibold">{active.name}</span>
            <p className="alumni-muted" style={{ fontSize: '0.78rem' }}>
              {active.batch} · {active.online ? 'Active now' : 'Offline'}
            </p>
          </div>
        </div>
        <div className="alumni-flex-wrap">
          <button type="button" className="alumni-icon-btn !p-2" aria-label="Voice call">
            <Phone size={18} />
          </button>
          <button type="button" className="alumni-icon-btn !p-2" aria-label="Video call">
            <Video size={18} />
          </button>
          <button
            type="button"
            className={`alumni-icon-btn !p-2 ${showInfo ? 'alumni-icon-btn-active' : ''}`}
            aria-label="Contact info"
            onClick={() => setShowInfo((p) => !p)}
          >
            <Info size={18} />
          </button>
        </div>
      </div>

      {/* Thread */}
      <div className="alumni-messenger-thread" ref={threadRef} aria-live="polite">
        {messages.map((msg, idx) => {
          const isMe = msg.me;
          const prevMe = idx > 0 ? messages[idx - 1].me : null;
          const grouped = prevMe === isMe;
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`alumni-bubble-row ${isMe ? 'alumni-bubble-row-me' : 'alumni-bubble-row-them'}`}
              style={{ marginTop: grouped ? '0.2rem' : '0.75rem' }}
            >
              {!isMe && !grouped && (
                <span style={{ fontSize: '0.78rem', color: '#94a3b8', paddingLeft: '0.25rem' }}>{active.name}</span>
              )}
              <div className={isMe ? 'alumni-bubble-me' : 'alumni-bubble-them'}>
                {msg.text}
              </div>
              <span style={{ fontSize: '0.72rem', color: '#64748b', padding: '0 0.25rem' }}>{msg.time}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Composer */}
      <div className="alumni-messenger-composer">
        <button type="button" className="alumni-icon-btn !border-0 !bg-transparent !p-1 text-gray-400" aria-label="Emoji">
          <Smile size={22} />
        </button>
        <input
          className="alumni-messenger-composer input"
          style={{ flex: 1, minWidth: 0, border: '1px solid #64708a', borderRadius: 999, background: '#141a2a', color: '#fff', padding: '0.75rem 1.1rem' }}
          placeholder={`Message ${active.name}…`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
          aria-label="Type a message"
        />
        <button
          type="button"
          className={`alumni-icon-btn !p-2 ${input.trim() ? 'alumni-icon-btn-active' : ''}`}
          onClick={sendMessage}
          disabled={!input.trim()}
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  ) : (
    <div className="alumni-messenger-main" style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div className="alumni-stack-md" style={{ textAlign: 'center', padding: '2rem' }}>
        <span className="alumni-gradient-title" style={{ fontSize: '3rem' }}>💬</span>
        <h2>Your Messages</h2>
        <p className="alumni-lead" style={{ maxWidth: '28ch', margin: 'auto' }}>
          Select an alumni from the list to start a conversation.
        </p>
      </div>
    </div>
  );

  const infoPanel = active && (
    <AnimatePresence>
      {showInfo && (
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          className="alumni-messenger-info"
        >
          <div className="alumni-stack-sm" style={{ textAlign: 'center', alignItems: 'center' }}>
            <AvatarCircle initials={active.avatar} size={72} online={active.online} />
            <span className="font-bold" style={{ fontSize: '1.1rem' }}>{active.name}</span>
            <span className="alumni-eyebrow">{active.batch}</span>
            {active.house && (
              <span
                className="alumni-badge alumni-pill-pad"
                style={{ borderColor: `${HOUSE_COLORS[active.house]}55`, background: `${HOUSE_COLORS[active.house]}18`, color: HOUSE_COLORS[active.house] }}
              >
                {active.house}
              </span>
            )}
          </div>

          <div className="alumni-divider" />

          <div className="alumni-stack-sm">
            <span className="alumni-eyebrow">Quick Actions</span>
            <a
              href={active.directory}
              className="alumni-icon-btn"
              style={{ width: '100%', justifyContent: 'flex-start' }}
            >
              <LinkIcon size={16} />
              <span>View in Directory</span>
            </a>
          </div>

          <div className="alumni-divider" />

          <div className="alumni-stack-sm">
            <span className="alumni-eyebrow">Media · {(threads[active.id] || []).filter(m => m.text.startsWith('[img]')).length} files</span>
            <p className="alumni-muted" style={{ fontSize: '0.82rem' }}>No shared photos yet.</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="alumni-canvas-500" style={{ minHeight: 'auto', paddingTop: '1.5rem', paddingBottom: '4rem' }}>
      <div className="alumni-container alumni-stack-md">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="alumni-stack-sm"
        >
          <span className="alumni-badge alumni-pill-pad">JNV Murshidabad Alumni</span>
          <h1 className="alumni-gradient-title">Messenger</h1>
          <p className="alumni-lead">Message and connect directly with fellow Navodayans.</p>
        </motion.div>

        {/* Messenger shell */}
        <div
          className="alumni-messenger-shell"
          style={{ gridTemplateColumns: showInfo && active ? '330px minmax(0,1fr) 270px' : '330px minmax(0,1fr)' }}
        >
          {/* Mobile: show sidebar or chat */}
          <div className={`alumni-messenger-sidebar-hidden ${mobilePane === 'list' ? '' : 'alumni-messenger-sidebar-hidden'}`} style={{ display: mobilePane === 'chat' ? 'none' : undefined }}>
            {sidebarContent}
          </div>

          <div style={{ display: mobilePane === 'list' ? 'none' : undefined }} className="hidden-on-mobile-list alumni-messenger-main-pane">
            {chatContent}
          </div>

          {/* Desktop: always show both */}
          <style>{`
            @media (min-width: 761px) {
              .hidden-on-mobile-list { display: flex !important; flex-direction: column; }
              .alumni-messenger-sidebar-hidden { display: flex !important; flex-direction: column; }
            }
          `}</style>

          {showInfo && active && infoPanel}
        </div>
      </div>
    </div>
  );
}
