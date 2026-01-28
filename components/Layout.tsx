import UrlInput from "./UrlInput";
import LogsPanel from "./LogsPanel";
import ProgressBar from "./ProgressBar";
import FileTree from "./FileTree";


export default function Layout() {
  return (
    <div className="h-screen flex flex-col p-4 gap-4">
      <UrlInput />
      <ProgressBar />

      <div className="flex flex-1 gap-4">
        <LogsPanel />
        <FileTree />
      </div>
    </div>
  );
}
