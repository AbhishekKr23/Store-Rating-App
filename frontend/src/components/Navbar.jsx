import React, { useContext } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const role = user ? user.role : localStorage.getItem("role");

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Store Ratings
        </Typography>

        {role === "ADMIN" && <Button color="inherit" component={Link} to="/admin">Admin</Button>}
        {role === "USER" && <Button color="inherit" component={Link} to="/user">User</Button>}
        {role === "OWNER" && <Button color="inherit" component={Link} to="/owner">Owner</Button>}

        {user ? (
          <Button color="inherit" onClick={logout}>Logout</Button>
        ) : (
          <Button color="inherit" component={Link} to="/login">Login</Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
