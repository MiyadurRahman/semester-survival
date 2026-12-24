import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { getHealth } from "./api/client.js";
import FrontPage from "./pages/FrontPage.jsx";
import CharacterSetupPage from "./pages/CharacterSetupPage.jsx";

// Phaser is big, so it is only downloaded when the player enters the campus.
const CampusPage = lazy(() => import("./pages/CampusPage.jsx"));

export default function App() {
  const [status, setStatus] = useState("checking");
  const [page, setPage] = useState("front"); // "front" | "setup" | "campus"
  const [playerProfile, setPlayerProfile] = useState({
    playerName: "",
    dressColor: "#e11d48",
  });

  const checkHealth = useCallback(() => {
    setStatus("checking");
    getHealth()
        .then((data) => setStatus(data.status === "ok" ? "ok" : "error"))
        .catch(() => setStatus("error"));
  }, []);

  useEffect(() => {
    checkHealth();
  }, [checkHealth]);

  const badge = {
    checking: "bg-slate-600 text-slate-200",
    ok: "bg-emerald-500 text-emerald-950",
    error: "bg-red-500 text-red-950",
  }[status];

  const text = {
    checking: "Connecting to server...",
    ok: "Server: ok",
    error: "Server not reachable. Is Spring Boot running on port 8080?",
  }[status];

  if (page === "campus") {
    return (
        <Suspense fallback={<p className="p-6">Loading the campus...</p>}>
          <CampusPage
              playerName={playerProfile.playerName}
              dressColor={playerProfile.dressColor}
          />
        </Suspense>
    );
  }

  if (page === "setup") {
    return (
        <CharacterSetupPage
            initialName={playerProfile.playerName}
            initialColor={playerProfile.dressColor}
            onBack={() => setPage("front")}
            onConfirm={(profile) => {
              setPlayerProfile(profile);
              setPage("campus");
            }}
        />
    );
  }

  return (
      <FrontPage
          onPlay={() => setPage("setup")}
          onRetryHealth={checkHealth}
          serverStatus={text}
          status={status}
          badgeClassName={badge}
      />
  );
}