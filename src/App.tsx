import { useState } from "react";
import { AppShell } from "@mantine/core";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Index from "./pages/Index";
import List from "./pages/List";
import { Routes, Route } from "react-router";

function App() {
  const [navbarOpened, setNavbarOpened] = useState(false);

  return (
    <AppShell
      header={{ height: 70 }}
      navbar={{
        width: { sm: 200, lg: 300 },
        breakpoint: "sm",
        collapsed: { mobile: !navbarOpened },
      }}
      footer={{ height: 60 }}
      padding="md"
    >
      <Header navbarOpened={navbarOpened} setNavbarOpened={setNavbarOpened} />
      <Navbar setNavbarOpened={setNavbarOpened} />
      <AppShell.Main>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="list">
            <Route path=":year" element={<List />} />
          </Route>
        </Routes>
      </AppShell.Main>
      <Footer />
    </AppShell>
  );
}

export default App;
