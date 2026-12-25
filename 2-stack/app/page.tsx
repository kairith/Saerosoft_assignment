import UndoRedoEditor from "./components/UndoRedoEditor";
import BrowserNavigation from "./components/BrowserNavigation";
import ModalStack from "./components/ModalStack";

export default function Home() {
  return (
    <main className="pb-10">
      <UndoRedoEditor />
      <BrowserNavigation />
      <ModalStack />
    </main>
  );
}
