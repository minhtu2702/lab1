import './App.css';
import React, { useState } from "react";
import StudentProfile from "./components/StudentProfile";
import FriendList from "./components/FriendList";
import initialStudent from "./data/student";
import initialFriends from "./data/friends";
import "./App.css";

function App() {
  const [student, setStudent] = useState(initialStudent);
  const [friends, setFriends] = useState(initialFriends);

  const toggleStudentStatus = () => {
    setStudent((currentStudent) => ({
      ...currentStudent,
      isOnline: !currentStudent.isOnline
    }));
  };

  const toggleFollow = (friendId) => {
    setFriends((currentFriends) =>
      currentFriends.map((friend) =>
        friend.id === friendId
          ? { ...friend, isFollowing: !friend.isFollowing }
          : friend
      )
    );
  };

  return (
    <main className="app-container">
      <div className="student-card">
        <StudentProfile student={student} onToggleStatus={toggleStudentStatus} />
      <FriendList friends={friends} onToggleFollow={toggleFollow} />
      </div>
      
    </main>
  );
}

export default App;