import { Bot, X } from "lucide-react";
import { Calistoga } from "next/font/google";

const calistoga = Calistoga({
  subsets: ["latin"],
  weight: "400",
});

const ChatHeader = ({ setIsOpen }: { setIsOpen: (value: boolean) => void }) => {
    return (
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b-3 border-(--btn-silhouette) bg-(--btn-hover) dark:bg-[#7fb8a1] text-(--btn-text)">
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-(--btn-silhouette) bg-(--btn-face)">
                    <Bot size={20} />
                </div>
                <div>
                    <h4 className={`text-base leading-tight ${calistoga.className}`}>Samir&apos;s AI Assistant</h4>
                    <span className="flex items-center gap-1.5 text-xs font-semibold opacity-80">
                        <span className="h-2 w-2 rounded-full bg-emerald-700" />
                        Online
                    </span>
                </div>
            </div>
            <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="btn-secondary h-8 w-8 rounded-full p-0">
                <X size={16} />
            </button>
        </div>
    )
};

export default ChatHeader;
