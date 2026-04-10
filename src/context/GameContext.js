import { createContext, useContext, useState, useEffect } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("gameverse-favorites")) || [];
    } catch {
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");
  const [sortBy, setSortBy] = useState("rating");

  const [user] = useState({
    name: "Ali Znaki",
    username: "@aliznaki",
    level: 21,
    xp: 2890,
    xpToNext: 3500,
    gamesPlayed: 134,
    totalHours: 847,
    winRate: 72,
    rank: "Diamond",
    memberSince: "Jan 2024",
  });

  useEffect(() => {
    localStorage.setItem("gameverse-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (game) => {
    setFavorites((prev) => {
      if (prev.find((g) => g.id === game.id)) return prev;
      return [...prev, game];
    });
  };

  const removeFavorite = (gameId) => {
    setFavorites((prev) => prev.filter((g) => g.id !== gameId));
  };

  const isFavorite = (gameId) => {
    return favorites.some((g) => g.id === gameId);
  };

  const toggleFavorite = (game) => {
    if (isFavorite(game.id)) {
      removeFavorite(game.id);
    } else {
      addFavorite(game);
    }
  };

  return (
    <GameContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        toggleFavorite,
        searchQuery,
        setSearchQuery,
        activeGenre,
        setActiveGenre,
        sortBy,
        setSortBy,
        user,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}
