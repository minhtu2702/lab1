import React from "react";

function FriendItem({ friend, onToggleFollow }) {
  return (
    <div className="friend-item">
      <div className="friend-info">
        <strong>{friend.name} - </strong>
        <strong>{friend.age} - </strong>
        <strong>{friend.address} </strong>
   
      <button
        type="button"
        className={`follow-button ${friend.isFollowing ? "following" : ""}`}
        onClick={() => onToggleFollow(friend.id)}
      >
        {friend.isFollowing ? "Unfollow" : "Follow"}
      </button>   
    </div>
  </div>
  );
}

export default FriendItem;