import React from "react";
import '../styles/ProfileInfo.css';

const infos = {
  id: 101,
  name: "Abdelaaziz KHOUDA",
  username: "abdelaaziz_dev",
  bio: "Software engineer grad from ALX Africa and Student at YNOV-Jobintech Full Stack program, Full-Stack Developer specialized in React & Node.js. Passionate about clean UI, performance, and building real-world projects.",
  location: "Rabat, Morocco",
  joinedAt: "2023-06-15",
  avatar: "https://i.pravatar.cc/150?img=12",

  // Stats
  stats: {
    posts: 42,
    followers: 380,
    following: 120,
  },

  // Contact
  contact: {
    email: "abdelaaziz@example.com",
    website: "https://portfolio.dev",
    github: "https://github.com/abdelaaziz",
    linkedin: "https://linkedin.com/in/abdelaaziz",
  },

  // Skills
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "TypeScript",
    "Git",
  ],
};

export const ProfileInfo = () => {
  return (
    <div className="profile-info">
      {/* Header */}
      <div className="profile-info-header">
        <img src={infos.avatar} alt={infos.name} />
        <div>
          <h2>{infos.name}</h2>
          <p>@{infos.username}</p>
        </div>
      </div>

      {/* Bio & Location */}
      <p>{infos.bio}</p>
      <p>📍 {infos.location}</p>
      <p>📅 Joined: {infos.joinedAt}</p>

      {/* Stats */}
      <div className="profile-stats">
        <div>
          <strong>{infos.stats.posts}</strong>
          <p>Posts</p>
        </div>
        <div>
          <strong>{infos.stats.followers}</strong>
          <p>Followers</p>
        </div>
        <div>
          <strong>{infos.stats.following}</strong>
          <p>Following</p>
        </div>
      </div>

      {/* Contact */}
      <div className="profile-contact">
        <h3>📞 Contact</h3>
        <p>Email: {infos.contact.email}</p>
        <p>
          Website: <a href={infos.contact.website} target="_blank" rel="noopener noreferrer">{infos.contact.website}</a>
        </p>
        <p>
          GitHub: <a href={infos.contact.github} target="_blank" rel="noopener noreferrer">{infos.contact.github}</a>
        </p>
        <p>
          LinkedIn: <a href={infos.contact.linkedin} target="_blank" rel="noopener noreferrer">{infos.contact.linkedin}</a>
        </p>
      </div>

      {/* Skills */}
      <div className="profile-skills">
        <h3>🔥 Skills</h3>
        {infos.skills.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>
    </div>
  );
};

