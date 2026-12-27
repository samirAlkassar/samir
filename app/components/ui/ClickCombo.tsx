"use client";

/**
 * Easter egg: click empty space fast to build a combo (x1, x2, x4 ... x4096).
 * Callouts at x16 / x128 / x1024, and at x4096 a "You won!" dialog with a shaking
 * chest that opens to random, silly loot.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileDown, X } from "lucide-react";
import { Calistoga } from "next/font/google";
import { twMerge } from "tailwind-merge";

const calistoga = Calistoga({
    subsets: ["latin"],
    weight: "400",
});

// ---- Tuning -----------------------------------------------------------------

const COMBO_WINDOW_MS = 800;  // max gap between clicks before the combo resets
// Doubling per click: x4096 is 13 quick clicks; callouts every 3 clicks along the way.
const WIN_AT = 4096;
// Each callout gets its own color, warming up as the combo grows.
const CALLOUTS: Record<number, { text: string; color: string }> = {
    16: { text: "Cool", color: "#7dd3fc" },        // sky blue
    128: { text: "Nice!", color: "#fdba74" },      // orange
    1024: { text: "Excellent!", color: "#f472b6" }, // hot pink
};

// Clicks on these never count, so normal browsing can't trigger the combo.
const INTERACTIVE = "a, button, input, textarea, select, label, summary, [role='button'], [contenteditable='true'], [data-no-combo]";

type Rarity = "Common" | "Rare" | "Epic" | "Legendary" | "Mythic";

const LOOT: { rarity: Rarity; item: string; flavor: string }[] = [
    // COMMON (12)
    { rarity: "Common", item: "+1 Respect", flavor: "Non-transferable. No refunds." },
    { rarity: "Common", item: "One suspiciously specific compliment", flavor: "I've been saving this one." },
    { rarity: "Common", item: "A virtual high five", flavor: "Physical contact DLC not included." },
    { rarity: "Common", item: "The last biscuit", flavor: "Probably slightly broken." },
    { rarity: "Common", item: "One terrible joke", flavor: "You are legally required to laugh." },
    { rarity: "Common", item: "A random fun fact", flavor: "You will never need this information." },
    { rarity: "Common", item: "The aux cord for 5 minutes", flavor: "Please don't ruin the vibe." },
    { rarity: "Common", item: "A professional head nod", flavor: "Respect has been acknowledged." },
    { rarity: "Common", item: "One meme delivery", flavor: "Quality not guaranteed." },
    { rarity: "Common", item: "A mysterious nickname", flavor: "It will make sense eventually. Maybe." },
    { rarity: "Common", item: "A +5% confidence boost", flavor: "Expires after the next embarrassing moment." },
    { rarity: "Common", item: "One free complaint session", flavor: "I will listen. No solutions promised." },

    // RARE (10)
    { rarity: "Rare", item: "A coffee on me", flavor: "Caffeine acquisition unlocked." },
    { rarity: "Rare", item: "One snack of your choice", flavor: "Within reasonable snack economics." },
    { rarity: "Rare", item: "A 10-minute walk together", flavor: "Touch grass achievement unlocked." },
    { rarity: "Rare", item: "A custom playlist", flavor: "Handpicked. Mildly questionable taste." },
    { rarity: "Rare", item: "One spontaneous photo session", flavor: "At least one picture will be usable." },
    { rarity: "Rare", item: "A terrible drawing of you", flavor: "It's the thought that counts." },
    { rarity: "Rare", item: "A 15-minute gaming session", flavor: "Prepare to lose gracefully." },
    { rarity: "Rare", item: "One story from the archives", flavor: "Some secrets are about to escape." },
    { rarity: "Rare", item: "A personalized meme", flavor: "Made specifically to attack you." },
    { rarity: "Rare", item: "One dessert adventure", flavor: "Calories are a future problem." },

    // EPIC (8)
    { rarity: "Epic", item: "A bicycle ride together", flavor: "Two wheels, questionable navigation." },
    { rarity: "Epic", item: "Coffee date with the legendary Samir", flavor: "A rare encounter indeed." },
    { rarity: "Epic", item: "A movie night", flavor: "You pick the movie. I judge it." },
    { rarity: "Epic", item: "An evening adventure", flavor: "Destination: currently classified." },
    { rarity: "Epic", item: "A sketch of your choice", flavor: "Artist's interpretation may vary." },
    { rarity: "Epic", item: "A homemade snack", flavor: "Chef's reputation not established." },
    { rarity: "Epic", item: "A 1v1 challenge of your choice", flavor: "Winner gets absolutely nothing extra." },
    { rarity: "Epic", item: "A full hour of uninterrupted hanging out", flavor: "No speedrunning this one." },

    // LEGENDARY (6)
    { rarity: "Legendary", item: "A custom drawing of you", flavor: "One-of-a-kind. Handcrafted with questionable sanity." },
    { rarity: "Legendary", item: "A mystery gift", flavor: "It's not expensive. It's just mysterious." },
    { rarity: "Legendary", item: "A full-day adventure", flavor: "We'll figure out where we're going." },
    { rarity: "Legendary", item: "Your very own character design", flavor: "You are now canon in my universe." },
    { rarity: "Legendary", item: "A personalized mini comic", flavor: "Your life deserves a questionable adaptation." },
    { rarity: "Legendary", item: "The Golden Ticket", flavor: "One activity of your choice. Within reason, obviously." },

    // MYTHIC (4)
    { rarity: "Mythic", item: "Customer art work", flavor: "A fully rendered custom illustration. No AI, just suffering." },
    { rarity: "Mythic", item: "The Legendary Memory", flavor: "We go somewhere and make a new core memory." },
    { rarity: "Mythic", item: "The Friendship DLC", flavor: "You get to plan an entire day together. I show up." },
    { rarity: "Mythic", item: "The One and Only", flavor: "A secret personalized surprise. Even I don't know how this ends." },
];

// Static colors for the lower tiers; Legendary and Mythic animate (see RarityTag).
const RARITY_STYLE: Record<Rarity, string> = {
    Common: "bg-zinc-300",
    Rare: "bg-sky-300",
    Epic: "bg-violet-300",
    Legendary: "bg-amber-300",   // fallback when motion is reduced
    Mythic: "bg-yellow-400",     // fallback when motion is reduced
};

// Legendary: cycles through the rainbow.
const LEGENDARY_COLORS = ["#fca5a5", "#fdba74", "#fde047", "#86efac", "#7dd3fc", "#c4b5fd", "#f9a8d4", "#fca5a5"];

// Mythic: a gold shimmer sweeping across the tag.
const MYTHIC_GOLD = "linear-gradient(110deg, #b8860b 0%, #e9b949 25%, #fff3b0 45%, #f5d76e 55%, #c99a2e 75%, #b8860b 100%)";

const CONFETTI_COLORS = ["var(--btn-hover)", "var(--btn-face)", "#f2c14e", "#f472b6", "#7dd3fc"];

type Pop = {
    id: number;
    x: number;
    y: number;
    text: string;
    level: number;      // 1..7, drives size and color
    rotate: number;
    callout: boolean;
    color?: string;
};

type Confetti = { id: number; x: number; y: number; rotate: number; color: string; round: boolean };

// ---- Component --------------------------------------------------------------

const ClickCombo = () => {
    const [pops, setPops] = useState<Pop[]>([]);
    const [won, setWon] = useState(false);
    const [loot, setLoot] = useState(LOOT[0]);
    const [opened, setOpened] = useState(false);
    const [confetti, setConfetti] = useState<Confetti[]>([]);

    const clicks = useRef(0);
    const lastClick = useRef(0);
    const nextId = useRef(0);
    const closeRef = useRef<HTMLButtonElement>(null);
    const wonAt = useRef(0);
    const reduceMotion = useReducedMotion();

    const addPop = useCallback((pop: Omit<Pop, "id">, lifeMs: number) => {
        const id = nextId.current++;
        setPops((prev) => [...prev, { ...pop, id }]);
        window.setTimeout(() => setPops((prev) => prev.filter((p) => p.id !== id)), lifeMs);
    }, []);

    const handlePointerDown = useCallback((e: PointerEvent) => {
        if (won) return;
        if (e.pointerType === "mouse" && e.button !== 0) return;
        const target = e.target as Element | null;
        if (target?.closest(INTERACTIVE)) return;

        const now = performance.now();
        clicks.current = now - lastClick.current <= COMBO_WINDOW_MS ? clicks.current + 1 : 1;
        lastClick.current = now;

        const level = clicks.current;
        const value = 2 ** (level - 1);

        // Fast clicking selects text; clear it once a combo is clearly going.
        if (level >= 3) window.getSelection()?.removeAllRanges();

        addPop({
            x: e.clientX,
            y: e.clientY,
            text: `x${value.toLocaleString("en-US")}`,
            level,
            rotate: Math.random() * 16 - 8,
            callout: false,
        }, 900);

        if (CALLOUTS[value]) {
            addPop({
                x: e.clientX,
                y: e.clientY - 56,
                text: CALLOUTS[value].text,
                color: CALLOUTS[value].color,
                level,
                rotate: Math.random() * 10 - 5,
                callout: true,
            }, 1300);
        }

        if (value >= WIN_AT) {
            clicks.current = 0;
            setLoot(LOOT[Math.floor(Math.random() * LOOT.length)]);
            setOpened(false);
            setConfetti([]);
            window.setTimeout(() => {
                wonAt.current = performance.now();
                setWon(true);
            }, 350);
        }
    }, [won, addPop]);

    useEffect(() => {
        window.addEventListener("pointerdown", handlePointerDown);
        return () => window.removeEventListener("pointerdown", handlePointerDown);
    }, [handlePointerDown]);

    // Dialog: Esc to close, lock page scroll, focus the close button.
    useEffect(() => {
        if (!won) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setWon(false);
        window.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [won]);

    const openChest = () => {
        if (opened || performance.now() - wonAt.current < 700) return;
        setOpened(true);
        setConfetti(
            Array.from({ length: 28 }, (_, i) => {
                const angle = (Math.PI * 2 * i) / 28 + Math.random() * 0.4;
                const distance = 90 + Math.random() * 90;
                return {
                    id: i,
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance - 40,
                    rotate: Math.random() * 540 - 270,
                    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                    round: i % 3 === 0,
                };
            })
        );
    };

    return (
        <>
            {/* Combo pops */}
            <div className="fixed inset-0 z-60 pointer-events-none overflow-hidden" aria-hidden="true">
                <AnimatePresence>
                    {pops.map((pop) => (
                        <motion.div
                            key={pop.id}
                            initial={{ opacity: 0, scale: 0.4, y: 0 }}
                            animate={
                                pop.callout
                                    ? { opacity: [0, 1, 1, 0], scale: [0.4, 1.15, 1, 1], y: -30, x: reduceMotion ? 0 : [0, -5, 5, -3, 3, 0] }
                                    : { opacity: [0, 1, 1, 0], scale: [0.4, 1.1, 1, 0.9], y: -44 }
                            }
                            transition={{ duration: pop.callout ? 1.2 : 0.85, ease: "easeOut" }}
                            style={{ left: pop.x, top: pop.y, rotate: pop.rotate }}
                            className="absolute -translate-x-1/2 -translate-y-1/2">
                            {pop.callout ? (
                                <span
                                    style={{ backgroundColor: pop.color }}
                                    className={`block whitespace-nowrap rounded-lg border-3 border-(--btn-silhouette) px-4 py-1.5 text-2xl md:text-3xl text-(--btn-text) shadow-[4px_4px_0_0_var(--btn-silhouette)] ${calistoga.className}`}>
                                    {pop.text}
                                </span>
                            ) : (
                                <span
                                    style={{ fontSize: `${0.8 + Math.min(pop.level, 10) * 0.12}rem` }}
                                    className={twMerge(
                                        "block whitespace-nowrap rounded-md border-2 border-(--btn-silhouette) px-2 py-0.5 font-bold text-(--btn-text) shadow-[2px_2px_0_0_var(--btn-silhouette)]",
                                        pop.level >= 4 ? "bg-(--btn-hover)" : "bg-(--btn-face)"
                                    )}>
                                    {pop.text}
                                </span>
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Win dialog */}
            <AnimatePresence>
                {won && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-70 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="combo-win-title"
                            initial={{ opacity: 0, y: 24, scale: 0.92 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 24, scale: 0.92 }}
                            transition={{ type: "spring", stiffness: 260, damping: 20 }}
                            className="relative w-full max-w-sm"
                            data-no-combo>
                            <div className="absolute inset-0 rounded-xl bg-(--btn-silhouette) translate-x-2 translate-y-2" />

                            <div className="relative rounded-xl border-3 border-(--btn-silhouette) bg-card px-6 pt-8 pb-6 text-center">
                                <button
                                    ref={closeRef}
                                    onClick={() => setWon(false)}
                                    aria-label="Close"
                                    className="btn-secondary absolute top-3 right-3 h-8 w-8 rounded-full p-0">
                                    <X size={16} />
                                </button>

                                <p className="text-xs font-bold uppercase tracking-widest text-foreground/60">x{WIN_AT.toLocaleString("en-US")} combo</p>
                                <h2 id="combo-win-title" className={`mt-1 text-4xl ${calistoga.className}`}>You won!</h2>

                                {/* Chest */}
                                <div className="relative mx-auto mt-6 h-36 w-44">
                                    {opened && (
                                        <motion.div
                                            initial={{ scale: 0, opacity: 0.8 }}
                                            animate={{ scale: 2.2, opacity: 0 }}
                                            transition={{ duration: 0.8, ease: "easeOut" }}
                                            className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--btn-hover)" />
                                    )}

                                    {confetti.map((c) => (
                                        <motion.span
                                            key={c.id}
                                            initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
                                            animate={{ x: c.x, y: [0, c.y, c.y + 60], opacity: [1, 1, 0], rotate: c.rotate, scale: 0.8 }}
                                            transition={{ duration: 1.2, ease: "easeOut" }}
                                            style={{ backgroundColor: c.color }}
                                            className={twMerge(
                                                "absolute left-1/2 top-1/2 h-2.5 w-2.5 border-2 border-(--btn-silhouette)",
                                                c.round ? "rounded-full" : "rounded-[2px]"
                                            )} />
                                    ))}

                                    {/* Zooms in once when the dialog appears */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}
                                        className="relative h-full w-full">
                                        {/* Then a short shake every 2 seconds until opened */}
                                        <motion.button
                                            type="button"
                                            onClick={openChest}
                                            disabled={opened}
                                            aria-label={opened ? "Chest opened" : "Open the chest"}
                                            animate={
                                                opened || reduceMotion
                                                    ? { rotate: 0 }
                                                    : { rotate: [0, -6, 6, -5, 5, -2, 0] }
                                            }
                                            transition={
                                                opened || reduceMotion
                                                    ? { duration: 0.2 }
                                                    : { duration: 0.6, delay: 1, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }
                                            }
                                            whileHover={opened ? undefined : { scale: 1.05 }}
                                            className="relative h-full w-full cursor-pointer disabled:cursor-default">
                                            <Chest opened={opened} />
                                        </motion.button>
                                    </motion.div>
                                </div>

                                <AnimatePresence mode="wait">
                                    {!opened ? (
                                        <motion.p
                                            key="hint"
                                            exit={{ opacity: 0, y: -6 }}
                                            className="mt-4 text-sm font-medium text-foreground/70">
                                            Something&apos;s rattling in there… click to open.
                                        </motion.p>
                                    ) : (
                                        <motion.div
                                            key="loot"
                                            initial={{ opacity: 0, y: 12, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            transition={{ delay: 0.25, type: "spring", stiffness: 260, damping: 18 }}
                                            className="mt-4">
                                            <RarityTag rarity={loot.rarity} reduceMotion={!!reduceMotion} />
                                            <p className={`mt-2 text-xl leading-snug ${calistoga.className}`}>{loot.item}</p>
                                            <p className="mt-1 text-sm text-foreground/70">{loot.flavor}</p>

                                            <div className="mt-6 flex justify-center gap-3">
                                                <a
                                                    href="/resume/Samir_Elkassar_Resume_2027.pdf"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn-primary text-sm">
                                                    <span>Resume</span>
                                                    <FileDown size={16} />
                                                </a>
                                                <button
                                                    type="button"
                                                    onClick={() => setWon(false)}
                                                    className="btn-secondary rounded-md px-4 py-2 text-sm font-semibold">
                                                    <span>Collect</span>
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

// ---- Rarity tag ---------------------------------------------------------------

const RarityTag = ({ rarity, reduceMotion }: { rarity: Rarity; reduceMotion: boolean }) => {
    const base = "inline-block rounded-sm border-2 border-(--btn-silhouette) px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-(--btn-text)";

    if (rarity === "Legendary" && !reduceMotion) {
        return (
            <motion.span
                className={base}
                animate={{ backgroundColor: LEGENDARY_COLORS }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
                {rarity}
            </motion.span>
        );
    }

    if (rarity === "Mythic") {
        return (
            <motion.span
                className={base}
                style={{ backgroundImage: MYTHIC_GOLD, backgroundSize: "250% 100%" }}
                animate={reduceMotion ? undefined : { backgroundPosition: ["0% 50%", "100% 50%"] }}
                transition={{ duration: 1.8, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}>
                {rarity}
            </motion.span>
        );
    }

    return <span className={twMerge(base, RARITY_STYLE[rarity])}>{rarity}</span>;
};

// ---- Chest artwork (flat, thick outline, matches the site) -------------------

const Chest = ({ opened }: { opened: boolean }) => (
    <svg viewBox="0 0 160 130" className="h-full w-full overflow-visible" aria-hidden="true">
        {/* shadow silhouette */}
        <rect x="26" y="62" width="116" height="62" rx="8" fill="var(--btn-silhouette)" />

        {/* glow inside when open */}
        {opened && <rect x="24" y="52" width="112" height="14" rx="4" fill="#fde68a" />}

        {/* body */}
        <g stroke="var(--btn-silhouette)" strokeWidth="4" strokeLinejoin="round">
            <rect x="20" y="56" width="116" height="62" rx="8" fill="#c98b4a" />
            <rect x="20" y="78" width="116" height="10" fill="#8a5a2b" />
            <rect x="34" y="56" width="12" height="62" fill="#f2c14e" />
            <rect x="110" y="56" width="12" height="62" fill="#f2c14e" />
        </g>

        {/* lid: hinges at its back-left corner */}
        <motion.g
            initial={false}
            animate={opened ? { rotate: -28, y: -10, x: -4 } : { rotate: 0, y: 0, x: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 12 }}
            style={{ transformBox: "fill-box", originX: 0, originY: 1 }}
            stroke="var(--btn-silhouette)"
            strokeWidth="4"
            strokeLinejoin="round">
            <path d="M20 56 V40 Q20 16 46 16 H110 Q136 16 136 40 V56 Z" fill="#d9995a" />
            <path d="M34 56 V20 H46 V56 Z" fill="#f2c14e" />
            <path d="M110 56 V18 H122 V56 Z" fill="#f2c14e" />
        </motion.g>

        {/* lock */}
        {!opened && (
            <g stroke="var(--btn-silhouette)" strokeWidth="4" strokeLinejoin="round">
                <rect x="66" y="46" width="24" height="26" rx="4" fill="#f2c14e" />
                <circle cx="78" cy="57" r="3" fill="var(--btn-silhouette)" stroke="none" />
                <rect x="76.5" y="58" width="3" height="7" fill="var(--btn-silhouette)" stroke="none" />
            </g>
        )}
    </svg>
);

export default ClickCombo;
