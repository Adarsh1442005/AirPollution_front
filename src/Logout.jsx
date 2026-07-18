

const user = JSON.parse(localStorage.getItem("user"));

 const handleLogout = (navigate) => {
    
    // Clear user info
    localStorage.removeItem("user");
    // Redirect back to login
    navigate("/");
  };
export default handleLogout;

  



