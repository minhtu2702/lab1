import React from "react";
import FriendItem from "./FriendItem";

function FriendList({ friends, onToggleFollow }) {
  return (
    <section className="friends-section">
      <div className="friends-heading">
        <h2>My Friends</h2>
        <p>Total Friends: {friends.length}</p>
      </div>
      <ul className="friend-list">
        {friends.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={onToggleFollow}
          />
        ))}
      </ul>
    </section>
  );
}

export default FriendList;