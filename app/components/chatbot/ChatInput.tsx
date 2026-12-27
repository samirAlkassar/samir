import { SendHorizonal } from "lucide-react";

type ChatInputProps = {
    inputValue: string;
    setInputValue: (value: string) => void;
    handleSendMessage: () => void;
    isTyping: boolean
}

const ChatInput = ({ inputValue, setInputValue, handleSendMessage, isTyping }: ChatInputProps) => {
    const canSend = inputValue.trim().length > 0 && !isTyping;

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
            }}
            className="flex items-center gap-3 p-3 border-t-3 border-(--btn-silhouette) bg-card">
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about Samir..."
                aria-label="Message"
                className="flex-1 min-w-0 rounded-md border-2 border-(--btn-silhouette) bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-foreground/40 outline-none transition-colors duration-150 focus:border-(--btn-hover)"
            />
            <button
                type="submit"
                disabled={!canSend}
                aria-label="Send message"
                className="btn-primary h-10 w-10 shrink-0 p-0 disabled:opacity-50 disabled:cursor-not-allowed">
                <SendHorizonal size={18} />
            </button>
        </form>
    )
};

export default ChatInput;
