import { Layers } from "lucide-react";

function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <Layers size={20} className="text-blue-600" />
          <span className="font-bold text-slate-800">
            QueueLess
          </span>
        </div>

        <p className="text-center text-sm text-slate-500">
          Digital Queue Management for Universities
        </p>
      </div>
    </footer>
  );
}

export default Footer;