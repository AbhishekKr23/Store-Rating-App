import Navbar from "./Navbar";

const Layout = ({ children }) => {
  return (
    <div>
      <Navbar />
      <main style={{ padding: "24px", textAlign: "left" }}>{children}</main>
    </div>
  );
};

export default Layout;
