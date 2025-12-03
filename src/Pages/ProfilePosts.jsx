import React from "react";
import '../styles/ProfilePosts.css'

const posts = [
  {
    id: 1,
    title: "Understanding React useEffect",
    author: "Abdel Khouda",
    date: "2025-01-10",
    likes: 42,
    comments: 5,
    content: "A simple explanation of how useEffect works and when to use it.",
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
  },
  {
    id: 2,
    title: "Why TypeScript Makes You a Better Developer",
    author: "Sarah Johnson",
    date: "2025-01-08",
    likes: 67,
    comments: 12,
    content: "Type safety, cleaner code, and fewer bugs — here’s why TS matters.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c"
  },
  {
    id: 3,
    title: "My Journey Learning Backend with Node.js",
    author: "Omar Bennani",
    date: "2025-01-05",
    likes: 23,
    comments: 3,
    content: "Here’s how I went from zero to building my first REST API.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  {
    id: 4,
    title: "CSS Tricks You Should Know in 2025",
    author: "Lina Ait",
    date: "2025-01-02",
    likes: 89,
    comments: 18,
    content: "From container queries to new pseudo-classes — CSS keeps evolving.",
    image: "https://images.unsplash.com/photo-1505685296765-3a2736de412f"
  },
  {
    id: 5,
    title: "How I Built a Full-Stack App in 27 Days",
    author: "Abdelaaziz",
    date: "2024-12-30",
    likes: 105,
    comments: 22,
    content: "The story behind Statify, the challenges, and what I learned.",
    image: "https://picsum.photos/seed/react123/600/400",
  },
];
const ProfilePosts = () => {
  return (
    <div className="posts">
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <img src={post.image} alt={post.title} />

            <p>{post.title}</p>
            <p>{post.content}</p>
            <p><strong>Author:</strong> {post.author}</p>

            <div className="stats">
              <span>❤️ {post.likes}</span>
              <span>💬 {post.comments}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProfilePosts;
