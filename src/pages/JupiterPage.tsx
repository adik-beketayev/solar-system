import { tr } from '../i18n';
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Bookmark, Send, Search, UserPlus, Image, Users } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { SOCIAL_POSTS, USERS, MY_PROFILE } from '../data/social';
import { useSocialStore } from '../store';
import './JupiterPage.css';

export default function JupiterPage() {
  const [tab, setTab] = useState<'feed' | 'explore' | 'profile'>('feed');
  const [search, setSearch] = useState('');
  const [newPostText, setNewPostText] = useState('');
  const [selectedProfile, setSelectedProfile] = useState<number | null>(null);

  const { likedPosts, bookmarkedPosts, myPosts, toggleLike, toggleBookmark, addPost } = useSocialStore();

  const allPosts = useMemo(() => {
    const userPosts = myPosts.map((p) => ({
      id: p.id,
      author: MY_PROFILE,
      content: p.content,
      image: p.image,
      likes: 0,
      comments: [],
      bookmarked: false,
      liked: false,
      createdAt: p.createdAt,
    }));
    return [...userPosts, ...SOCIAL_POSTS];
  }, [myPosts]);

  const filteredUsers = USERS.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.username.toLowerCase().includes(search.toLowerCase()));
  const profile = selectedProfile ? USERS.find(u => u.id === selectedProfile) : null;

  const handlePost = () => {
    if (!newPostText.trim()) return;
    addPost(newPostText);
    setNewPostText('');
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return tr("только что");
    if (hours < 24) return tr("{#}ч назад", hours);
    return tr("{#}д назад", Math.floor(hours / 24));
  };

  return (
    <PageWrapper accentColor="#ff9800" bgColor="#0a0a10">
      <div className="jupiter-page">
        {/* Header */}
        <header className="jupiter-header">
          <h1 className="jupiter-logo">
            <Users size={22} />
            <span>Dev<span style={{color:'#ff9800'}}>Connect</span></span>
          </h1>
          <div className="jupiter-tabs">
            <button className={`jupiter-tab ${tab === 'feed' ? 'active' : ''}`} onClick={() => setTab('feed')}>{tr("Лента")}</button>
            <button className={`jupiter-tab ${tab === 'explore' ? 'active' : ''}`} onClick={() => setTab('explore')}>{tr("Поиск")}</button>
            <button className={`jupiter-tab ${tab === 'profile' ? 'active' : ''}`} onClick={() => { setTab('profile'); setSelectedProfile(null); }}>{tr("Профиль")}</button>
          </div>
        </header>

        <div className="jupiter-content">
          {/* Feed */}
          {tab === 'feed' && (
            <div className="jupiter-feed">
              {/* New Post */}
              <div className="jupiter-new-post">
                <img src={MY_PROFILE.avatar} alt="" className="jupiter-avatar" />
                <div className="jupiter-new-post-body">
                  <textarea
                    placeholder={tr("Что нового в мире кода?")}
                    value={newPostText}
                    onChange={e => setNewPostText(e.target.value)}
                    rows={3}
                  />
                  <div className="jupiter-new-post-actions">
                    <button className="jupiter-attach-btn" aria-label={tr("Прикрепить изображение")}><Image size={18} /></button>
                    <button className="jupiter-post-btn" onClick={handlePost} disabled={!newPostText.trim()}>
                      <Send size={16} />{" " + tr("Опубликовать")}</button>
                  </div>
                </div>
              </div>

              {/* Posts */}
              {allPosts.map(post => (
                <motion.div key={post.id} className="jupiter-post" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="jupiter-post-header">
                    <img src={post.author.avatar} alt="" className="jupiter-avatar" onClick={() => { setSelectedProfile(post.author.id); setTab('profile'); }} />
                    <div>
                      <span className="jupiter-post-name" onClick={() => { setSelectedProfile(post.author.id); setTab('profile'); }}>{post.author.name}</span>
                      <span className="jupiter-post-username">@{post.author.username}</span>
                      <span className="jupiter-post-time">{formatDate(post.createdAt)}</span>
                    </div>
                  </div>

                  <p className="jupiter-post-content">{post.content}</p>
                  {post.image && <img src={post.image} alt="" className="jupiter-post-image" loading="lazy" />}

                  <div className="jupiter-post-actions">
                    <button className={`jupiter-action-btn ${likedPosts.includes(post.id) ? 'liked' : ''}`} onClick={() => toggleLike(post.id)}>
                      <Heart size={18} fill={likedPosts.includes(post.id) ? '#ef4444' : 'none'} />
                      <span>{post.likes + (likedPosts.includes(post.id) ? 1 : 0)}</span>
                    </button>
                    <button className="jupiter-action-btn">
                      <MessageCircle size={18} />
                      <span>{post.comments.length}</span>
                    </button>
                    <button className={`jupiter-action-btn ${bookmarkedPosts.includes(post.id) ? 'bookmarked' : ''}`} onClick={() => toggleBookmark(post.id)}>
                      <Bookmark size={18} fill={bookmarkedPosts.includes(post.id) ? '#ff9800' : 'none'} />
                    </button>
                  </div>

                  {/* Comments */}
                  {post.comments.length > 0 && (
                    <div className="jupiter-comments">
                      {post.comments.map(c => (
                        <div key={c.id} className="jupiter-comment">
                          <img src={c.author.avatar} alt="" className="jupiter-avatar-sm" />
                          <div>
                            <span className="jupiter-comment-name">{c.author.name}</span>
                            <p>{c.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {/* Explore */}
          {tab === 'explore' && (
            <div className="jupiter-explore">
              <div className="jupiter-search-bar">
                <Search size={18} />
                <input placeholder={tr("Поиск пользователей...")} value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <div className="jupiter-user-list">
                {filteredUsers.map(user => (
                  <div key={user.id} className="jupiter-user-card" onClick={() => { setSelectedProfile(user.id); setTab('profile'); }}>
                    <img src={user.avatar} alt="" className="jupiter-avatar" />
                    <div className="jupiter-user-info">
                      <span className="jupiter-user-name">{user.name}</span>
                      <span className="jupiter-user-username">@{user.username}</span>
                      <span className="jupiter-user-bio">{user.bio}</span>
                    </div>
                    <button className="jupiter-follow-btn"><UserPlus size={16} />{" " + tr("Подписаться")}</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Profile */}
          {tab === 'profile' && (
            <div className="jupiter-profile">
              {(() => {
                const p = profile || MY_PROFILE;
                const isMe = !profile || profile.id === MY_PROFILE.id;
                return (
                  <>
                    <div className="jupiter-profile-header">
                      <div className="jupiter-profile-banner" />
                      <img src={p.avatar} alt="" className="jupiter-profile-avatar" />
                      <div className="jupiter-profile-info">
                        <h2>{p.name}</h2>
                        <span className="jupiter-user-username">@{p.username}</span>
                        <p className="jupiter-profile-bio">{p.bio}</p>
                        <div className="jupiter-profile-stats">
                          <span><strong>{p.posts + (isMe ? myPosts.length : 0)}</strong>{" " + tr("публикаций")}</span>
                          <span><strong>{p.followers}</strong>{" " + tr("подписчиков")}</span>
                          <span><strong>{p.following}</strong>{" " + tr("подписок")}</span>
                        </div>
                      </div>
                    </div>

                    <div className="jupiter-profile-posts">
                      {isMe && myPosts.length === 0 && (
                        <div className="jupiter-empty">
                          <p>{tr("У вас пока нет публикаций")}</p>
                          <button onClick={() => setTab('feed')}>{tr("Создать первый пост")}</button>
                        </div>
                      )}
                      {allPosts.filter(post => post.author.id === p.id).map(post => (
                        <div key={post.id} className="jupiter-post compact">
                          <p className="jupiter-post-content">{post.content}</p>
                          {post.image && <img src={post.image} alt="" className="jupiter-post-image" />}
                          <span className="jupiter-post-time">{formatDate(post.createdAt)}</span>
                        </div>
                      ))}
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* Sidebar */}
          <aside className="jupiter-sidebar">
            <div className="jupiter-sidebar-card">
              <h4>{tr("Рекомендации")}</h4>
              {USERS.slice(0, 3).map(u => (
                <div key={u.id} className="jupiter-rec-user" onClick={() => { setSelectedProfile(u.id); setTab('profile'); }}>
                  <img src={u.avatar} alt="" className="jupiter-avatar-sm" />
                  <div>
                    <span className="jupiter-rec-name">{u.name}</span>
                    <span className="jupiter-rec-username">@{u.username}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="jupiter-sidebar-card">
              <h4>{tr("Популярные темы")}</h4>
              <div className="jupiter-tags">
                {['React', 'TypeScript', 'Node.js', 'Python', 'DevOps', 'UI/UX', 'ML', 'Docker'].map(tag => (
                  <span key={tag} className="jupiter-tag">#{tag}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </PageWrapper>
  );
}
