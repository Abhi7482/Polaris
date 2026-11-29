import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession } from '../context/SessionContext';

const RESET_SECONDS = 120; // 2 minutes to match the actual print time

/* ───────────────────────────────────────────────────────────────
   LIVE COUNTDOWN TIMER — Big, pulsing, impossible to miss
   ─────────────────────────────────────────────────────────────── */
const CountdownTimer = () => {
    const [seconds, setSeconds] = useState(RESET_SECONDS);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds((s) => (s > 0 ? s - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const progress = 1 - seconds / RESET_SECONDS;

    return (
        <div className="flex flex-col items-center gap-4">
            {/* Circular progress ring */}
            <div className="relative w-44 h-44 lg:w-52 lg:h-52">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    {/* Background ring */}
                    <circle
                        cx="60" cy="60" r="52"
                        fill="none"
                        stroke="#E8DED4"
                        strokeWidth="6"
                    />
                    {/* Progress ring */}
                    <motion.circle
                        cx="60" cy="60" r="52"
                        fill="none"
                        stroke="#5B4A3E"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 52}
                        strokeDashoffset={2 * Math.PI * 52 * (1 - progress)}
                        transition={{ duration: 0.5, ease: 'linear' }}
                    />
                </svg>
                {/* Countdown digits inside the ring */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.span
                        key={seconds}
                        initial={{ scale: 1.08, opacity: 0.7 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-5xl lg:text-6xl font-bold text-[#5B4A3E] tabular-nums font-[Outfit]"
                    >
                        {mins}:{secs.toString().padStart(2, '0')}
                    </motion.span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A8077] mt-1">
                        remaining
                    </span>
                </div>
            </div>
        </div>
    );
};

/* ───────────────────────────────────────────────────────────────
   ELEGANT PHOTO-STRIP DEVELOPING ANIMATION
   Clean floating strip with shimmer — no ugly printer box
   ─────────────────────────────────────────────────────────────── */
const PrintingAnimation = () => {
    return (
        <div className="relative flex flex-col items-center select-none">
            {/* Ambient glow behind the strip */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-80 bg-[#CBBFAF]/30 rounded-full blur-[60px] pointer-events-none" />

            {/* Floating photo strip */}
            <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                className="relative z-10"
            >
                {/* Paper strip container */}
                <div className="relative w-36 lg:w-40 bg-white rounded-xl shadow-[0_25px_60px_-12px_rgba(91,74,62,0.25),0_8px_20px_-4px_rgba(91,74,62,0.1)] p-3 flex flex-col gap-2.5">

                    {/* 4 photo slots with staggered shimmer developing effect */}
                    {[0, 1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gradient-to-br from-[#E8DED4] to-[#D8CFC3]"
                        >
                            {/* "Developing" photo — warm tinted placeholder */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0, 0.6, 0.3, 0.6] }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 4,
                                    delay: i * 0.6,
                                    ease: 'easeInOut',
                                }}
                                className="absolute inset-0 bg-gradient-to-br from-[#C4B5A3] via-[#B8A892] to-[#D4C7B8]"
                            />

                            {/* Shimmer scan line */}
                            <motion.div
                                animate={{ x: ['-120%', '220%'] }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 2.2,
                                    delay: i * 0.4,
                                    ease: 'easeInOut',
                                }}
                                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                            />

                            {/* Subtle inner border */}
                            <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-black/[0.04]" />
                        </div>
                    ))}

                    {/* Polaris branding at bottom */}
                    <div className="flex items-center justify-center gap-1.5 pt-1 pb-0.5">
                        <div className="w-5 h-[1px] bg-[#CBBFAF]" />
                        <span className="text-[8px] lg:text-[9px] font-bold uppercase tracking-[0.35em] text-[#A09688]">
                            Polaris
                        </span>
                        <div className="w-5 h-[1px] bg-[#CBBFAF]" />
                    </div>
                </div>

                {/* Glossy paper reflection overlay */}
                <div className="absolute inset-0 z-20 pointer-events-none rounded-xl bg-gradient-to-br from-white/20 via-transparent to-transparent" />
            </motion.div>

            {/* Processing dots below the strip */}
            <div className="flex items-center gap-1.5 mt-6">
                {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        animate={{
                            opacity: [0.2, 1, 0.2],
                            scale: [0.8, 1.1, 0.8],
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 1.4,
                            delay: i * 0.25,
                            ease: 'easeInOut',
                        }}
                        className="w-2 h-2 rounded-full bg-[#5B4A3E]"
                    />
                ))}
            </div>
        </div>
    );
};

/* ───────────────────────────────────────────────────────────────
   FLASHING WARNING STRIP — attention-grabbing "DON'T PULL" notice
   ─────────────────────────────────────────────────────────────── */
const DontPullWarning = () => (
    <motion.div
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        className="w-full max-w-lg mx-auto flex items-center gap-3 bg-[#F5E6D8] border-2 border-[#D4A574] rounded-2xl px-5 py-4 shadow-[0_8px_24px_-6px_rgba(212,165,116,0.3)]"
    >
        {/* Hand / Stop Icon */}
        <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#D4A574] flex items-center justify-center shadow-sm">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 11V6a2 2 0 0 0-4 0v1" />
                <path d="M14 10V4a2 2 0 0 0-4 0v2" />
                <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
                <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
            </svg>
        </div>
        <div className="flex-1">
            <p className="text-base lg:text-lg font-bold text-[#5B4A3E] leading-tight">
                Do NOT pull the photo strip
            </p>
            <p className="text-sm text-[#8A7A6E] mt-0.5">
                Let the print come out completely on its own
            </p>
        </div>
    </motion.div>
);

/* ───────────────────────────────────────────────────────────────
   MAIN PRINTING PAGE
   ─────────────────────────────────────────────────────────────── */
const Printing = () => {
    const navigate = useNavigate();
    const { resetSession, options } = useSession();

    useEffect(() => {
        const timer = setTimeout(async () => {
            await resetSession();
            navigate('/');
        }, RESET_SECONDS * 1000);
        return () => clearTimeout(timer);
    }, [navigate, resetSession]);

    return (
        <div className="relative h-screen w-screen overflow-hidden flex flex-col items-center justify-center bg-[#F6F2EB] select-none">
            {/* Ambient background */}
            <div className="bg-noise-fine" />
            <div className="absolute top-[-15%] right-[-5%] w-[800px] h-[800px] bg-gradient-to-b from-[#CBBFAF] to-transparent opacity-20 blur-[120px] rounded-full animate-drift pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[700px] h-[700px] bg-gradient-to-t from-[#E8DED4] to-transparent opacity-30 blur-[100px] rounded-full animate-drift-delayed pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full max-w-6xl flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-14 px-8 lg:px-12"
            >
                {/* LEFT COLUMN — Printer Animation */}
                <div className="flex-shrink-0">
                    <PrintingAnimation />
                </div>

                {/* RIGHT COLUMN — All text content */}
                <div className="flex flex-col items-center lg:items-start gap-6 w-full max-w-lg text-center lg:text-left">

                    {/* Title */}
                    <div>
                        <p className="type-label text-[#8A8077] mb-2">Printing in Progress</p>
                        <h1 className="type-hero text-4xl lg:text-5xl text-[#5B4A3E] leading-tight">
                            Your photos are<br />
                            <span className="italic font-serif font-normal">being printed.</span>
                        </h1>
                    </div>

                    {/* BIG COUNTDOWN CARD */}
                    <div className="w-full glass-optical chromatic-edge rounded-[2rem] px-8 py-8 shadow-[0_30px_60px_-15px_rgba(91,74,62,0.14)] flex flex-col items-center gap-5">
                        {/* Header banner */}
                        <div className="bg-[#5B4A3E] text-[#F6F2EB] rounded-xl px-6 py-3 w-full text-center shadow-[0_10px_25px_-5px_rgba(91,74,62,0.35)]">
                            <div className="flex items-center justify-center gap-2.5">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="9" />
                                    <polyline points="12 7 12 12 15.5 14" />
                                </svg>
                                <span className="text-xl lg:text-2xl font-bold uppercase tracking-wider">
                                    Please Wait
                                </span>
                            </div>
                        </div>

                        {/* Countdown circle */}
                        <CountdownTimer />

                        {/* Don't pull warning */}
                        <DontPullWarning />
                    </div>

                    {/* Collect from tray */}
                    <div className="flex flex-col items-center lg:items-center w-full gap-2 pt-1">
                        <p className="text-base lg:text-lg font-medium text-[#5B4A3E]">
                            Collect your photos from the{' '}
                            <span className="font-bold underline decoration-[#CBBFAF] underline-offset-4 decoration-2">
                                tray below
                            </span>
                        </p>
                        {/* Animated arrows */}
                        <div className="flex flex-col items-center -space-y-2 mt-1">
                            {[0, 1, 2].map((i) => (
                                <motion.svg
                                    key={i}
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#5B4A3E"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    animate={{ opacity: [0.15, 1, 0.15], y: [0, 5, 0] }}
                                    transition={{ repeat: Infinity, duration: 1.3, ease: 'easeInOut', delay: i * 0.2 }}
                                >
                                    <path d="M6 9l6 6 6-6" />
                                </motion.svg>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Bottom progress bar — subtle auto-reset indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5">
                <div className="w-48 h-1 bg-[#E8DED4] rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: RESET_SECONDS, ease: 'linear' }}
                        className="h-full bg-[#5B4A3E]/50 rounded-full"
                    />
                </div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8A8077]/70">
                    Returning to start screen
                </span>
            </div>
        </div>
    );
};

export default Printing;
