import UrlShortenerPanel from "./components/UrlShortenerPanel";
import FileIntegrityPanel from "./components/FileIntegrityPanel";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <UrlShortenerPanel />
      <FileIntegrityPanel />
    </main>
  );
}
