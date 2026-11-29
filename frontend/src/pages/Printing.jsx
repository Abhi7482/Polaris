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
   REALISTIC PRINTER ANIMATION with real frame strip
   ─────────────────────────────────────────────────────────────── */
const PrinterAnimation = ({ filterType = 'color', frameId = 'Classic Black' }) => {
    const frameSrc = `/frames/${filterType}/${frameId}.png`;

    return (
        <div className="relative flex flex-col items-center select-none w-full">
            {/* ── Printer Body ── */}
            <div className="relative z-30 w-64 lg:w-72">
                {/* Top housing */}
                <div className="relative bg-[#5B4A3E] rounded-t-2xl rounded-b-lg h-16 lg:h-18 shadow-[0_20px_50px_-10px_rgba(91,74,62,0.45)] border border-white/10 flex items-center justify-between px-5">
                    <span className="text-[9px] lg:text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E8DED4]/70">
                        Polaris
                    </span>
                    <div className="flex items-center gap-2">
                        <motion.div
                            animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.15, 0.85] }}
                            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                            className="w-2 h-2 rounded-full bg-[#A8D5BA] shadow-[0_0_12px_#A8D5BA]"
                        />
                        <span className="text-[8px] lg:text-[9px] font-bold uppercase tracking-[0.15em] text-[#E8DED4]/60">
                            Active
                        </span>
                    </div>
                </div>

                {/* Output slot */}
                <div className="relative mx-auto w-[85%] h-2.5 bg-[#241C16] rounded-b-sm shadow-[inset_0_2px_6px_rgba(0,0,0,0.5)] overflow-hidden">
                    <motion.div
                        animate={{ x: ['-100%', '250%'] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                        className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#F6F2EB]/30 to-transparent"
                    />
                </div>
            </div>

            {/* ── Photo Strip emerging from printer ── */}
            <div className="relative z-10 w-36 lg:w-40 h-[420px] lg:h-[460px] overflow-hidden flex justify-center">
                {/* Top shadow under the slot */}
                <div className="absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-[#241C16]/25 to-transparent z-20 pointer-events-none" />

                <motion.div
                    animate={{
                        y: ['-105%', '0%', '0%', '110%'],
                        opacity: [0, 1, 1, 0],
                        rotateZ: [0, -0.3, 0.2, 0],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 7,
                        times: [0, 0.45, 0.78, 1],
                        ease: [0.25, 0.1, 0.25, 1],
                    }}
                    className="relative w-[75%] shadow-[0_18px_40px_rgba(91,74,62,0.3),0_4px_12px_rgba(91,74,62,0.15)] rounded-[3px]"
                    style={{ transformOrigin: 'center top' }}
                >
                    {/* Fake glossy paper sheen */}
                    <div className="absolute inset-0 z-20 pointer-events-none rounded-[3px] bg-gradient-to-br from-white/15 via-transparent to-white/5" />

                    <img
                        src={frameSrc}
                        alt={frameId}
                        onError={(e) => {
                            if (!e.target.src.endsWith('/frames/color/Classic%20Black.png')) {
                                e.target.src = '/frames/color/Classic Black.png';
                            }
                        }}
                        className="w-full h-auto block rounded-[3px]"
                        draggable="false"
                    />
                </motion.div>

                {/* Bottom fade where the strip exits */}
                <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-[#F6F2EB] to-transparent z-20 pointer-events-none" />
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
                    <PrinterAnimation
                        filterType={options?.filter || 'color'}
                        frameId={options?.frame || 'Classic Black'}
                    />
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
