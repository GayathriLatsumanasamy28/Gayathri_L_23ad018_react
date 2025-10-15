import React from "react";

function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="form-container">
      <h2>Welcome {user ? user.name : "Guest"} !!!</h2>
      <p>This is the Home Page of your React Login App.</p>
    </div>
  );
}

export default Home;
