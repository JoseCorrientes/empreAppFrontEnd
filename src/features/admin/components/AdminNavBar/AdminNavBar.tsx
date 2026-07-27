import { LanguageSelector } from "@/components/shared/LanguageSelector/LanguageSelector";

export const AdminNavBar = () => {
  return (
    <header className="h-16 border-b flex items-center px-6 shrink-0 justify-between bg-blue-300">
      {/* Izquierda */}
      <div className="flex items-center gap-3">
        <h1 className="text-white font-semibold text-lg">NAV BAR</h1>
      </div>
      {/* Derecha */}
      <div className="flex items-center gap-4">
        <LanguageSelector />
      </div>
    </header>
  );
};
