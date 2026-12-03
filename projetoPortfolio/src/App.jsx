import { BackgroundPixelStars } from "@/components/ui/BackgroundPixelStars";
import AppRoutes from "@/router/AppRoutes";

export function App() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-page bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAIElEQVR42mIUEhJiwAbevXuHVZyJgUQwqmEUDB0AEGAADd8DEPTX6ksAAAAASUVORK5CYII=')] bg-size-[10px] text-ink">
      <BackgroundPixelStars />

      <AppRoutes />
    </div>
  );
}

export default App;
