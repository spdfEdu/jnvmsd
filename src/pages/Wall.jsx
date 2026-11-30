import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowBigDown,
  ArrowBigUp,
  Bookmark,
  ChevronDown,
  Image as ImageIcon,
  MessageSquare,
  MoreHorizontal,
  PenSquare,
  Reply,
  Send,
  Share2,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { useAuth } from '../auth/useAuth';

const HOUSE_COLORS = {
  Aravali: '#60a5fa',
  Nilgiri: '#34d399',
  Shivalik: '#fb923c',
  Udaigiri: '#a78bfa',
  Official: '#f5d58b',
};

/* ─── helpers ─────────────────────────────────────────────────────── */
function timeAgo(unixTs) {
  if (!unixTs) return '';
  const seconds = Math.floor((Date.now() - unixTs * 1000) / 1000);
  const intervals = [
    { label: 'yr', seconds: 31536000 },
    { label: 'mo', seconds: 2592000 },
    { label: 'wk', seconds: 604800 },
    { label: 'd', seconds: 86400 },
    { label: 'h', seconds: 3600 },
    { label: 'm', seconds: 60 },
  ];
  for (const { label, seconds: sec } of intervals) {
    const count = Math.floor(seconds / sec);
    if (count >= 1) return `${count}${label} ago`;
  }
  return 'just now';
}

/* ─── small helpers ──────────────────────────────────────────────── */
function AvatarCircle({ initials, size = 44, img }) {
  if (img) {
    return (
      <img
        src={img}
        alt={initials}
        className="alumni-chat-avatar"
        style={{
          width: size,
          height: size,
          fontSize: size < 36 ? '0.72rem' : '0.9rem',
          flexShrink: 0,
          objectFit: 'cover',
        }}
        aria-hidden="true"
      />
    );
  }
  return (
    <span
      className="alumni-chat-avatar"
      style={{ width: size, height: size, fontSize: size < 36 ? '0.72rem' : '0.9rem', flexShrink: 0 }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

function VoteRail({ upvotes, myVote, onUp, onDown, vertical = true }) {
  return (
    <div className={`alumni-vote-rail${vertical ? '' : ' !flex-row'}`}>
      <button
        type="button"
        onClick={onUp}
        aria-label="Upvote"
        className={`alumni-icon-btn !border-0 !bg-transparent !p-1 ${myVote === 1 ? 'text-amber-400' : 'text-gray-400'}`}
      >
        <ArrowBigUp size={22} />
      </button>
      <span className="text-xs font-bold text-white select-none" aria-label={`${upvotes} votes`}>
        {upvotes}
      </span>
      <button
        type="button"
        onClick={onDown}
        aria-label="Downvote"
        className={`alumni-icon-btn !border-0 !bg-transparent !p-1 ${myVote === -1 ? 'text-blue-400' : 'text-gray-400'}`}
      >
        <ArrowBigDown size={22} />
      </button>
    </div>
  );
}

/* ─── comment tree ───────────────────────────────────────────────── */
function CommentNode({ comment, depth = 0, onVote, onReply, postId }) {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [showReplies, setShowReplies] = useState(true);

  function submitReply() {
    if (!replyText.trim()) return;
    onReply(postId, comment.id, replyText.trim());
    setReplyText('');
    setShowReplyBox(false);
  }

  return (
    <div className="alumni-comment-node">
      <div className="flex items-center gap-2 flex-wrap">
        <AvatarCircle initials={comment.avatar} size={32} />
        <span className="font-semibold text-sm">{comment.author}</span>
        <span className="alumni-muted" style={{ fontSize: '0.78rem' }}>{comment.time}</span>
      </div>
      <p className="alumni-muted" style={{ fontSize: '0.95rem' }}>{comment.text}</p>
      <div className="alumni-flex-wrap">
        <VoteRail
          upvotes={comment.upvotes}
          myVote={comment.myVote}
          onUp={() => onVote('comment', postId, comment.id, 1)}
          onDown={() => onVote('comment', postId, comment.id, -1)}
          vertical={false}
        />
        <button
          type="button"
          className="alumni-icon-btn"
          onClick={() => setShowReplyBox((p) => !p)}
        >
          <Reply size={14} />
          <span>Reply</span>
        </button>
        {comment.replies?.length > 0 && (
          <button
            type="button"
            className="alumni-icon-btn"
            onClick={() => setShowReplies((p) => !p)}
          >
            <ChevronDown size={14} className={`transition-transform ${showReplies ? 'rotate-180' : ''}`} />
            <span>{comment.replies.length} {comment.replies.length === 1 ? 'reply' : 'replies'}</span>
          </button>
        )}
      </div>

      <AnimatePresence>
        {showReplyBox && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex gap-2 items-center alumni-mt-xs"
          >
            <input
              className="alumni-search-input flex-1"
              placeholder="Write a reply…"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submitReply()}
              autoFocus
            />
            <button type="button" className="alumni-icon-btn" onClick={submitReply} disabled={!replyText.trim()}>
              <Send size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {depth < 4 && comment.replies?.length > 0 && showReplies && (
        <div className="alumni-comment-branch">
          {comment.replies.map((reply) => (
            <CommentNode
              key={reply.id}
              comment={reply}
              depth={depth + 1}
              onVote={onVote}
              onReply={onReply}
              postId={postId}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── single post card ───────────────────────────────────────────── */
function PostCard({ post, onVote, onComment, onReply, onSave }) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  function submitComment() {
    if (!commentText.trim()) return;
    onComment(post.id, commentText.trim());
    setCommentText('');
  }

  const houseColor = HOUSE_COLORS[post.house] || '#f5d58b';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="alumni-post-card"
    >
      {/* Vote rail */}
      <VoteRail
        upvotes={post.upvotes}
        myVote={post.myVote}
        onUp={() => onVote('post', post.id, null, 1)}
        onDown={() => onVote('post', post.id, null, -1)}
      />

      {/* Content */}
      <div className="alumni-stack-sm">
        {/* Author row */}
        <div className="alumni-flex-wrap">
          <AvatarCircle initials={post.avatar} size={40} img={post.img} />
          <div>
            {post.title && (
              <span className="font-semibold text-sm" style={{ display: 'block', marginBottom: '0.15rem' }}>{post.title}</span>
            )}
            <span className="font-semibold">{post.author}</span>
            {post.house && (
              <span
                className="alumni-pill-pad alumni-badge"
                style={{ borderColor: `${houseColor}55`, background: `${houseColor}18`, color: houseColor, fontSize: '0.72rem', marginLeft: '0.5rem' }}
              >
                {post.house}
              </span>
            )}
            {post.batch === 'Official' && (
              <span className="alumni-badge alumni-pill-pad" style={{ marginLeft: '0.5rem', fontSize: '0.72rem' }}>
                <Sparkles size={11} /> Official
              </span>
            )}
            <p className="alumni-muted" style={{ fontSize: '0.78rem' }}>{post.batch} · {post.time}</p>
          </div>
        </div>

        {/* Body */}
        <p style={{ lineHeight: 1.72, color: '#e2e8f0' }}>{post.content}</p>

        {/* Image */}
        {post.image && (
          <img src={post.image} alt="Post media" className="alumni-post-image" loading="lazy" />
        )}

        {/* Action bar */}
        <div className="alumni-flex-wrap">
          <button
            type="button"
            className={`alumni-icon-btn ${showComments ? 'alumni-icon-btn-active' : ''}`}
            onClick={() => setShowComments((p) => !p)}
            aria-expanded={showComments}
          >
            <MessageSquare size={16} />
            <span>{post.replies ?? post.comments.length}</span>
          </button>
          <button type="button" className="alumni-icon-btn">
            <Share2 size={16} />
            <span>Share</span>
          </button>
          <button
            type="button"
            className={`alumni-icon-btn ${post.saved ? 'alumni-icon-btn-active' : ''}`}
            onClick={() => onSave(post.id)}
            aria-label={post.saved ? 'Unsave' : 'Save'}
          >
            <Bookmark size={16} />
            <span>{post.saved ? 'Saved' : 'Save'}</span>
          </button>
          <button type="button" className="alumni-icon-btn" aria-label="More options">
            <MoreHorizontal size={16} />
          </button>
        </div>

        {/* Comments section */}
        <AnimatePresence>
          {showComments && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="alumni-stack-sm"
            >
              <div className="alumni-divider" />
              {/* New comment input */}
              <div className="flex gap-2 items-center">
                <input
                  className="alumni-search-input flex-1"
                  placeholder="Add a comment…"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && submitComment()}
                />
                <button type="button" className="alumni-icon-btn" onClick={submitComment} disabled={!commentText.trim()}>
                  <Send size={15} />
                </button>
              </div>
              {/* Comment list */}
              {post.comments.length === 0 && (
                <p className="alumni-muted" style={{ fontSize: '0.88rem', textAlign: 'center', padding: '0.75rem' }}>
                  Be the first to comment
                </p>
              )}
              <div className="alumni-stack-sm">
                {post.comments.map((c) => (
                  <CommentNode
                    key={c.id}
                    comment={c}
                    onVote={onVote}
                    onReply={onReply}
                    postId={post.id}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

/* ─── compose post panel ─────────────────────────────────────────── */
function ComposePost({ onPublish }) {
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [open, setOpen] = useState(false);
  const fileRef = useRef(null);

  function pickImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  function removeImage() {
    setImage(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    if (fileRef.current) fileRef.current.value = '';
  }

  function publish() {
    if (!text.trim()) return;
    onPublish({ text: text.trim(), preview, image });
    setText('');
    removeImage();
    setOpen(false);
  }

  return (
    <div className="alumni-glass alumni-panel-pad alumni-stack-sm">
      <div className="alumni-flex-wrap" style={{ cursor: 'text' }} onClick={() => setOpen(true)}>
        <AvatarCircle initials="ME" size={40} />
        <div
          className="flex-1 rounded-full border border-slate-600 text-slate-400 alumni-px-sm"
          style={{ padding: '0.65rem 1rem', fontSize: '0.95rem', background: 'rgba(15,23,42,0.6)', cursor: 'text' }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setOpen(true)}
        >
          Share something with alumni…
        </div>
        <button type="button" className="alumni-icon-btn" onClick={() => { setOpen(true); setTimeout(() => fileRef.current?.click(), 100); }}>
          <ImageIcon size={18} />
        </button>
        <button type="button" className="alumni-icon-btn" onClick={() => setOpen(true)}>
          <PenSquare size={18} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="alumni-stack-sm"
          >
            <div className="alumni-divider" />
            <textarea
              className="alumni-search-input w-full"
              style={{ borderRadius: '14px', padding: '0.85rem', minHeight: '110px', resize: 'vertical' }}
              placeholder="What's on your mind, Navodayan?"
              value={text}
              onChange={(e) => setText(e.target.value)}
              autoFocus
            />
            {preview && (
              <div style={{ position: 'relative', width: 'fit-content' }}>
                <img src={preview} alt="Preview" className="alumni-post-image" style={{ maxHeight: 200 }} />
                <button
                  type="button"
                  className="alumni-icon-btn"
                  style={{ position: 'absolute', top: 8, right: 8 }}
                  onClick={removeImage}
                  aria-label="Remove image"
                >
                  <X size={15} />
                </button>
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={pickImage} />
            <div className="alumni-flex-wrap">
              <button type="button" className="alumni-icon-btn" onClick={() => fileRef.current?.click()}>
                <ImageIcon size={16} />
                <span>Add photo</span>
              </button>
              <div style={{ flex: 1 }} />
              <button type="button" className="secondary alumni-icon-btn" onClick={() => { setOpen(false); setText(''); removeImage(); }}>
                Cancel
              </button>
              <button
                type="button"
                onClick={publish}
                disabled={!text.trim()}
                className="alumni-icon-btn alumni-icon-btn-active"
                style={{ background: text.trim() ? '#f5d58b' : undefined, color: text.trim() ? '#172038' : undefined }}
              >
                <Send size={15} />
                <span>Post</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── sidebar widgets ────────────────────────────────────────────── */
function SortBar({ sort, setSort }) {
  const opts = [
    { key: 'hot', label: 'Hot', icon: <TrendingUp size={15} /> },
    { key: 'new', label: 'New', icon: <Sparkles size={15} /> },
  ];
  return (
    <div className="alumni-glass-soft alumni-panel-pad-sm alumni-flex-wrap">
      {opts.map((o) => (
        <button
          key={o.key}
          type="button"
          className={`alumni-icon-btn ${sort === o.key ? 'alumni-icon-btn-active' : ''}`}
          onClick={() => setSort(o.key)}
        >
          {o.icon} <span>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ─── main Wall page ─────────────────────────────────────────────── */
export default function Wall() {
  const { account } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sort, setSort] = useState('hot');

  useEffect(() => {
    let cancelled = false;
    async function fetchPosts() {
      try {
        setLoading(true);
        const res = await fetch('https://api.jnvmurshidabad.workers.dev/api/wall/posts');
        if (!res.ok) throw new Error('Failed to load posts');
        const data = await res.json();
        if (cancelled) return;
        const mapped = (data.posts || []).map((p) => ({
          id: p.id,
          author: p.author?.name || 'Navodayan',
          batch: p.author?.batch ? `Batch ${p.author.batch}` : 'Member',
          avatar: p.author?.initials || null,
          img: p.author?.avatar || null,
          house: p.author?.badge ? 'Official' : null,
          time: timeAgo(p.created_at),
          content: p.body || p.title || '',
          title: p.title || null,
          image: p.image || null,
          upvotes: p.score ?? 0,
          myVote: p.myVote || null,
          comments: [],
          replies: p.replies ?? 0,
          saved: false,
          canEdit: p.canEdit,
        }));
        setPosts(mapped);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchPosts();
    return () => { cancelled = true; };
  }, []);

  const sorted = [...posts].sort((a, b) =>
    sort === 'hot' ? b.upvotes - a.upvotes : b.id.localeCompare(a.id)
  );

  function vote(type, postId, commentId, dir) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        if (type === 'post') {
          const was = post.myVote;
          const delta = was === dir ? -dir : dir - (was || 0);
          return { ...post, upvotes: post.upvotes + delta, myVote: was === dir ? null : dir };
        }
        const patchComments = (comments) =>
          comments.map((c) => {
            if (c.id === commentId) {
              const was = c.myVote;
              const delta = was === dir ? -dir : dir - (was || 0);
              return { ...c, upvotes: c.upvotes + delta, myVote: was === dir ? null : dir };
            }
            return { ...c, replies: patchComments(c.replies || []) };
          });
        return { ...post, comments: patchComments(post.comments) };
      })
    );
  }

  function addComment(postId, text) {
    const newComment = {
      id: Date.now(),
      author: account?.user?.name || 'Navodayan',
      avatar: (account?.user?.name || 'NA').slice(0, 2).toUpperCase(),
      time: 'just now',
      text,
      upvotes: 0,
      myVote: null,
      replies: [],
    };
    setPosts((prev) =>
      prev.map((p) => p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p)
    );
  }

  function addReply(postId, commentId, text) {
    const newReply = {
      id: Date.now(),
      author: account?.user?.name || 'Navodayan',
      avatar: (account?.user?.name || 'NA').slice(0, 2).toUpperCase(),
      time: 'just now',
      text,
      upvotes: 0,
      myVote: null,
    };
    const patchComments = (comments) =>
      comments.map((c) => {
        if (c.id === commentId) return { ...c, replies: [...(c.replies || []), newReply] };
        return { ...c, replies: patchComments(c.replies || []) };
      });
    setPosts((prev) =>
      prev.map((p) => p.id === postId ? { ...p, comments: patchComments(p.comments) } : p)
    );
  }

  function publishPost({ text, preview }) {
    const newPost = {
      id: Date.now(),
      author: account?.user?.name || 'Navodayan',
      batch: 'Member',
      avatar: (account?.user?.name || 'NA').slice(0, 2).toUpperCase(),
      house: account?.member?.data?.House || null,
      time: 'just now',
      content: text,
      image: preview || null,
      upvotes: 1,
      myVote: 1,
      comments: [],
      saved: false,
    };
    setPosts((prev) => [newPost, ...prev]);
  }

  function toggleSave(postId) {
    setPosts((prev) =>
      prev.map((p) => p.id === postId ? { ...p, saved: !p.saved } : p)
    );
  }

  const savedPosts = posts.filter((p) => p.saved);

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
          <h1 className="alumni-gradient-title">Alumni Wall</h1>
          <p className="alumni-lead">Share memories, updates, and news with the JNV Murshidabad community.</p>
        </motion.div>

        {loading && (
          <div className="alumni-stack-md" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
            <span className="alumni-gradient-title" style={{ fontSize: '3rem' }}>⏳</span>
            <p className="alumni-lead">Loading posts from the wall…</p>
          </div>
        )}

        {error && !loading && (
          <div className="alumni-stack-md" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
            <span className="alumni-gradient-title" style={{ fontSize: '3rem' }}>⚠️</span>
            <p className="alumni-lead">{error}</p>
          </div>
        )}

        {!loading && !error && (
        <div className="alumni-wall-layout">
          {/* Feed */}
          <div className="alumni-wall-main">
            <ComposePost onPublish={publishPost} />
            <SortBar sort={sort} setSort={setSort} />
            <AnimatePresence mode="popLayout">
              {sorted.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onVote={vote}
                  onComment={addComment}
                  onReply={addReply}
                  onSave={toggleSave}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <aside className="alumni-wall-sidebar">
            <div className="alumni-glass alumni-panel-pad alumni-stack-sm">
              <span className="alumni-eyebrow">About this Wall</span>
              <h2 style={{ fontSize: '1.1rem' }}>JNV Murshidabad Community</h2>
              <p className="alumni-muted" style={{ fontSize: '0.88rem' }}>
                A space for Navodayans to reconnect, share memories, celebrate milestones, and stay informed about alumni events.
              </p>
              <div className="alumni-divider" />
              <div className="alumni-stack-sm">
                {[
                  { label: 'Alumni posts', value: posts.length },
                  { label: 'Comments today', value: posts.reduce((s, p) => s + (p.replies ?? 0), 0) },
                  { label: 'Saved by you', value: savedPosts.length },
                ].map((item) => (
                  <div key={item.label} className="alumni-flex-wrap" style={{ justifyContent: 'space-between' }}>
                    <span className="alumni-muted" style={{ fontSize: '0.88rem' }}>{item.label}</span>
                    <span className="font-bold text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {savedPosts.length > 0 && (
              <div className="alumni-glass-soft alumni-panel-pad alumni-stack-sm">
                <span className="alumni-eyebrow">Saved Posts</span>
                {savedPosts.map((p) => (
                  <div key={p.id} className="alumni-comment-node">
                    <span className="font-semibold" style={{ fontSize: '0.88rem' }}>{p.author}</span>
                    <p className="alumni-muted" style={{ fontSize: '0.82rem' }}>
                      {p.content.slice(0, 70)}…
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="alumni-glass-soft alumni-panel-pad alumni-stack-sm">
              <span className="alumni-eyebrow">House Communities</span>
              {Object.entries(HOUSE_COLORS).filter(([k]) => k !== 'Official').map(([house, color]) => (
                <div key={house} className="alumni-flex-wrap" style={{ gap: '0.5rem' }}>
                  <span style={{ width: 10, height: 10, borderRadius: 999, background: color, display: 'inline-block', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.9rem', color: '#e2e8f0' }}>{house}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
        )}
      </div>
    </div>
  );
}
