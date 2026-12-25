import { useState } from "react";
import BrowserHistoryPage from "./pages/BrowserHistoryPage";
import InfiniteImageScrollingPage from "./pages/InfiniteImageScrollingPage";
import LRUCachePage from "./pages/LRUCachePage";
import ActivityFeedPage from "./pages/ActivityFeedPage";

const EXERCISES = [
  { title: "1. Browser History", Page: BrowserHistoryPage },
  { title: "2. Product Carousel", Page: InfiniteImageScrollingPage },
  { title: "3. LRU Cache", Page: LRUCachePage },
  { title: "4. Activity Feed", Page: ActivityFeedPage },
];

export default function App() {
  const [active, setActive] = useState(0);
  const { Page } = EXERCISES[active];

  return (
    <main style={{ fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ padding: "0 40px" }}>List Assignment</h1>
      <nav style={{ display: "flex", gap: 8, padding: "0 40px" }}>
        {EXERCISES.map((exercise, index) => (
          <button
            key={exercise.title}
            onClick={() => setActive(index)}
            style={{ fontWeight: index === active ? 700 : 400 }}
          >
            {exercise.title}
          </button>
        ))}
      </nav>
      <Page />
    </main>
  );
}
