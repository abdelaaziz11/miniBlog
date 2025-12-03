import React from "react";
import { Link, Outlet } from "react-router-dom";
import '../styles/ProfileLayout.css'

const ProfileLayout = () => {
  return (
    <>
      <div className="profile-layout">
        <h2>Profile</h2>
        <div className="content"  style={{ display: "flex" }}>
            
          <aside className="sidebar">
            <ul>
              <li>
                 <Link to="info">Infos</Link>
              </li>
              <li>
                <Link to="posts">Posts</Link>
              </li>
            </ul>
          </aside> 

          <main className="conten">
           <Outlet />
          </main>
        </div>
      </div>

    </>
  );
};

export default ProfileLayout;
