"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Heart, MessageCircle, Search, Send, UserRound, CalendarDays, Tag, ArrowUpDown, X, CheckCircle2, MessageSquareText } from "lucide-react";
import { initialPosts, topicLabels, type ForumPost, type ForumReply } from "@/lib/data";

type Topic = "all" | ForumPost["topic"];
type Sort = "newest" | "oldest" | "popular";

const topics: { value: Topic; label: string }[] = [
  { value: "all", label: "All topics" },
  { value: "traffic", label: "Traffic management" },
  { value: "waste", label: "Waste management" },
  { value: "energy", label: "Energy solutions" },
  { value: "water", label: "Water management" },
  { value: "general", label: "General discussion" },
];

const emptyPost = { name: "", topic: "general" as ForumPost["topic"], title: "", content: "" };
const emptyReply = { name: "", content: "" };

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Colombo" });
}

export default function FeedbackForum() {
  const [posts, setPosts] = useState<ForumPost[]>(initialPosts);
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState<Topic>("all");
  const [sort, setSort] = useState<Sort>("newest");
  const [newPost, setNewPost] = useState(emptyPost);
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [newReply, setNewReply] = useState(emptyReply);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("urbanrise-forum-posts");
      if (stored) {
        const parsed = JSON.parse(stored) as ForumPost[];
        if (Array.isArray(parsed)) setPosts(parsed);
      }
    } catch {
      // Ignore malformed or unavailable browser storage and keep the sample discussions.
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { window.localStorage.setItem("urbanrise-forum-posts", JSON.stringify(posts)); } catch { /* Storage can be disabled by the browser. */ }
  }, [posts, loaded]);

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = posts.filter((post) => {
      const topicMatches = topic === "all" || post.topic === topic;
      const searchMatches = !query || `${post.title} ${post.content} ${post.name}`.toLowerCase().includes(query);
      return topicMatches && searchMatches;
    });
    return [...filtered].sort((a, b) => sort === "popular" ? b.likes - a.likes : sort === "oldest" ? new Date(a.date).getTime() - new Date(b.date).getTime() : new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [posts, search, topic, sort]);

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 4500);
  };

  const submitPost = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newPost.name.trim() || !newPost.title.trim() || !newPost.content.trim()) return;
    const post: ForumPost = { id: Date.now(), name: newPost.name.trim(), date: new Date().toISOString(), topic: newPost.topic, title: newPost.title.trim(), content: newPost.content.trim(), likes: 0, userLiked: false, replies: [] };
    setPosts((current) => [post, ...current]);
    setNewPost(emptyPost);
    showNotice("Your discussion has been added to this browser's demo forum.");
  };

  const startReply = (postId: number) => {
    setReplyTo(postId);
    setNewReply(emptyReply);
    window.setTimeout(() => document.getElementById("post-composer")?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  };

  const submitReply = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (replyTo === null || !newReply.name.trim() || !newReply.content.trim()) return;
    const reply: ForumReply = { id: Date.now(), name: newReply.name.trim(), date: new Date().toISOString(), content: newReply.content.trim(), likes: 0, userLiked: false };
    setPosts((current) => current.map((post) => post.id === replyTo ? { ...post, replies: [...post.replies, reply] } : post));
    setReplyTo(null);
    setNewReply(emptyReply);
    showNotice("Your reply has been added to the discussion.");
  };

  const togglePostLike = (postId: number) => setPosts((current) => current.map((post) => post.id === postId ? { ...post, likes: post.likes + (post.userLiked ? -1 : 1), userLiked: !post.userLiked } : post));
  const toggleReplyLike = (postId: number, replyId: number) => setPosts((current) => current.map((post) => post.id !== postId ? post : { ...post, replies: post.replies.map((reply) => reply.id === replyId ? { ...reply, likes: reply.likes + (reply.userLiked ? -1 : 1), userLiked: !reply.userLiked } : reply) }));

  return (
    <div className="rounded-[28px] border border-[#e1eae4] bg-white card-shadow">
      <div className="border-b border-[#eaf0eb] p-5 sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"><div><div className="flex items-center gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e8f4ef] text-[#087e79]"><MessageSquareText size={18}/></span><h2 className="display-font text-2xl font-extrabold tracking-[-.05em] text-[#193f3e]">Join the discussion</h2></div><p className="mt-2 text-xs text-[#82928c]">Explore ideas and talk about the city’s future.</p></div><div className="grid gap-2 sm:grid-cols-[1fr_190px_160px] lg:w-[610px]">
          <label className="relative block"><span className="sr-only">Search discussions</span><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#81928b]"/><input className="form-field !rounded-full !py-2.5 !pl-9 !text-xs" type="search" placeholder="Search discussions..." value={search} onChange={(event) => setSearch(event.target.value)}/></label>
          <label><span className="sr-only">Filter by topic</span><select className="form-field !rounded-full !py-2.5 !text-xs" value={topic} onChange={(event) => setTopic(event.target.value as Topic)}>{topics.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
          <label className="relative"><span className="sr-only">Sort discussions</span><ArrowUpDown size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#81928b]"/><select className="form-field !rounded-full !py-2.5 !pl-9 !text-xs" value={sort} onChange={(event) => setSort(event.target.value as Sort)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="popular">Most popular</option></select></label>
        </div></div>
      </div>

      {notice && <div className="mx-5 mt-5 flex items-center gap-2 rounded-xl bg-[#eef8f1] px-4 py-3 text-xs font-semibold text-[#3d7757] sm:mx-7" role="status"><CheckCircle2 size={15}/>{notice}<button type="button" className="ml-auto" onClick={() => setNotice("")} aria-label="Dismiss notice"><X size={14}/></button></div>}

      <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[.82fr_1.18fr]">
        <section id="post-composer" className="h-fit rounded-[23px] bg-[#f1f6f1] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3"><div><p className="eyebrow">Your voice matters</p><h3 className="display-font mt-2 text-xl font-extrabold tracking-[-.05em] text-[#193f3e]">{replyTo === null ? "Share your thoughts" : "Write a reply"}</h3></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#087e79]"><Send size={17}/></span></div>
          {replyTo !== null && <div className="mt-4 flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs text-[#60756e]"><span>Replying to: <strong>{posts.find((post) => post.id === replyTo)?.title ?? "discussion"}</strong></span><button type="button" className="text-[#718780] hover:text-[#173d3d]" onClick={() => setReplyTo(null)} aria-label="Cancel reply"><X size={15}/></button></div>}
          {replyTo === null ? <form onSubmit={submitPost} className="mt-5 space-y-4">
            <div><label htmlFor="post-name" className="form-label">Your name</label><input id="post-name" className="form-field !bg-white" value={newPost.name} onChange={(event) => setNewPost({ ...newPost, name: event.target.value })} placeholder="Enter your name" required maxLength={60}/></div>
            <div><label htmlFor="post-topic" className="form-label">Topic</label><select id="post-topic" className="form-field !bg-white" value={newPost.topic} onChange={(event) => setNewPost({ ...newPost, topic: event.target.value as ForumPost["topic"] })}>{topics.filter((item) => item.value !== "all").map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></div>
            <div><label htmlFor="post-title" className="form-label">Title</label><input id="post-title" className="form-field !bg-white" value={newPost.title} onChange={(event) => setNewPost({ ...newPost, title: event.target.value })} placeholder="A clear title for your idea" required maxLength={100}/></div>
            <div><label htmlFor="post-content" className="form-label">Your message</label><textarea id="post-content" className="form-field min-h-32 resize-y !bg-white" value={newPost.content} onChange={(event) => setNewPost({ ...newPost, content: event.target.value })} placeholder="Share your idea, suggestion or concern..." required maxLength={1500}/></div>
            <button className="btn-primary w-full" type="submit">Publish discussion <Send size={15}/></button>
          </form> : <form onSubmit={submitReply} className="mt-5 space-y-4">
            <div><label htmlFor="reply-name" className="form-label">Your name</label><input id="reply-name" className="form-field !bg-white" value={newReply.name} onChange={(event) => setNewReply({ ...newReply, name: event.target.value })} placeholder="Enter your name" required maxLength={60}/></div>
            <div><label htmlFor="reply-content" className="form-label">Your reply</label><textarea id="reply-content" className="form-field min-h-36 resize-y !bg-white" value={newReply.content} onChange={(event) => setNewReply({ ...newReply, content: event.target.value })} placeholder="Type your reply..." required maxLength={1000}/></div>
            <div className="flex gap-2"><button className="btn-primary flex-1" type="submit">Submit reply <Send size={15}/></button><button className="btn-secondary" type="button" onClick={() => setReplyTo(null)}>Cancel</button></div>
          </form>}
          <p className="mt-4 text-[10px] leading-4 text-[#93a29a]">Please keep conversations respectful, relevant and constructive.</p>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between gap-3"><div><h3 className="text-sm font-extrabold text-[#1b4140]">Community discussions</h3><p className="mt-1 text-[11px] text-[#87968f]">{filteredPosts.length} {filteredPosts.length === 1 ? "discussion" : "discussions"} found</p></div><span className="rounded-full bg-[#edf5ef] px-3 py-1.5 text-[10px] font-extrabold text-[#5a786b]">Community forum</span></div>
          {filteredPosts.length === 0 ? <div className="rounded-[22px] border border-dashed border-[#dbe7df] px-5 py-14 text-center"><MessageCircle size={25} className="mx-auto text-[#92b7a4]"/><p className="mt-3 text-sm font-bold text-[#47625a]">No discussions found.</p><p className="mt-1 text-xs text-[#8a9a93]">Try a different search or be the first to start a conversation.</p></div> : <div className="space-y-4">
            {filteredPosts.map((post) => <article key={post.id} className="rounded-[22px] border border-[#e6ede7] p-4 transition hover:border-[#c9ded0] sm:p-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-[#8a9a93]"><span className="inline-flex items-center gap-1.5 font-bold text-[#57736a]"><UserRound size={12}/>{post.name}</span><span className="inline-flex items-center gap-1.5"><CalendarDays size={12}/>{formatDate(post.date)}</span><span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf5ef] px-2.5 py-1 font-bold text-[#55806b]"><Tag size={10}/>{topicLabels[post.topic]}</span></div>
              <h4 className="display-font mt-3 text-lg font-extrabold leading-6 tracking-[-.035em] text-[#1c4140]">{post.title}</h4>
              <p className="mt-2 whitespace-pre-line text-xs leading-6 text-[#71847e]">{post.content}</p>
              <div className="mt-4 flex items-center gap-2 border-t border-[#eef2ed] pt-3"><button type="button" onClick={() => togglePostLike(post.id)} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-bold transition ${post.userLiked ? "bg-[#fff0ef] text-[#d65d5d]" : "bg-[#f5f8f4] text-[#748982] hover:bg-[#fff0ef] hover:text-[#d65d5d]"}`} aria-pressed={post.userLiked}><Heart size={14} fill={post.userLiked ? "currentColor" : "none"}/>{post.likes} {post.likes === 1 ? "Like" : "Likes"}</button><button type="button" onClick={() => startReply(post.id)} className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f8f4] px-3 py-2 text-[11px] font-bold text-[#748982] transition hover:bg-[#e8f4ef] hover:text-[#087e79]"><MessageCircle size={14}/> Reply</button><span className="ml-auto text-[10px] text-[#9aa8a1]">{post.replies.length} {post.replies.length === 1 ? "reply" : "replies"}</span></div>
              {post.replies.length > 0 && <div className="mt-4 space-y-3 border-l-2 border-[#dcebe0] pl-4">{post.replies.map((reply) => <div key={reply.id} className="rounded-xl bg-[#f7f9f6] p-3"><div className="flex flex-wrap items-center gap-2 text-[10px] text-[#8a9a93]"><span className="font-extrabold text-[#57736a]">{reply.name}</span><span>·</span><span>{formatDate(reply.date)}</span></div><p className="mt-2 text-xs leading-5 text-[#71847e]">{reply.content}</p><button type="button" onClick={() => toggleReplyLike(post.id, reply.id)} className={`mt-2 inline-flex items-center gap-1 text-[10px] font-bold ${reply.userLiked ? "text-[#d65d5d]" : "text-[#8a9a93] hover:text-[#d65d5d]"}`} aria-pressed={reply.userLiked}><Heart size={11} fill={reply.userLiked ? "currentColor" : "none"}/>{reply.likes} {reply.likes === 1 ? "Like" : "Likes"}</button></div>)}</div>}
            </article>)}
          </div>}
        </section>
      </div>
      <div className="border-t border-[#eaf0eb] bg-[#fafcf9] px-5 py-4 text-[10px] leading-5 text-[#91a098] sm:px-7">Demo forum: posts, likes and replies are saved in this browser only. They are not sent to a server or shared with other visitors.</div>
    </div>
  );
}
