const MainLayout = ({ children }) => (
  <div className="layout">
    <Navbar />
    <main>{children}</main>
    <Footer />
  </div>
);