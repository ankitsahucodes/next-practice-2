
export default function RootLayout({ children }) {
  return (
    <>
        <header style={{ background: "red" }}>Header (Marketing)</header>
        {children}
        <footer style={{ background: "aqua" }}>Footer (Marketing)</footer>
    </>
  );
}
