import React from "react";

function StudentProfile({ student, onToggleStatus }) {
  return (
    <section className="profile-card" >
     <div className="profile-header" style={{ display: "flex"}}>
        <div className="avatar-wrap" style ={{marginBottom: "15px"}}>
          <img className="avatar" style={{maxWidth:"75%"}} src={student.avatar}/>
          <p className={student.isOnline ? "online" : "offline"}>
            {student.isOnline ? "Online" : "Offline"}
          </p>
        </div>
        <div className="profile-heading">
          <h3>{student.fullName.trim()}</h3>
          <p>Student Profile Card</p>
          <strong>Student ID: {student.studentId}</strong>
          
        </div>
      </div>

      <div className="profile-section">
        <strong>Information</strong>
        <p className="info-line">{student.fullName.trim()} ({student.studentId}) — class {student.className}, subject {student.subject}</p>
      </div>
      <div className="profile-section">
        <div style ={{marginBottom: "15px"}}>
          <strong >Class: </strong>
          <span>{student.className}</span>
        </div>
        <div style ={{marginBottom: "15px"}}>
          <strong>Subject: </strong>
          <span>{student.subject}</span>
        </div>
      </div>

      <div className="profile-section"  style ={{marginBottom: "15px"}}>
        <strong>Hobbies</strong>
        <div className="hobby-list">
          {student.hobbies.map((hobby) => (
            <span className="hobby" key={hobby}>{hobby} {" "}</span>
          ))}
        </div>
      </div>

      <div className="profile-section status-section">
        <strong>Current Student Status</strong>
        <p className="status-text">
          <span className={student.isOnline ? "online-text" : "offline-text"}>
            {student.isOnline ? "Online — Student is available now." : "Offline — Student is not available now."}
          </span>
        </p>
        <button
          type="button"
          style ={{marginBottom: "15px"}}
          className={`status-button ${student.isOnline ? "to-offline" : "to-online"}`}
          onClick={onToggleStatus}
        >
          Switch to {student.isOnline ? "Offline" : "Online"}
        </button>
      </div>
    </section>
  );
}

export default StudentProfile;