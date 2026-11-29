import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';

// --- HARDCODED FRAME CONFIG ---
const templates = {
    color: [
        { id: 'Classic Black',   name: 'Classic Black',   desc: 'Minimal Dark',    hex: '#1a1a1a' },
        { id: 'Film Strip',      name: 'Film Strip',      desc: 'Kodak Vibes',     hex: '#3E2723' },
        { id: 'Black Polka',     name: 'Black Polka',     desc: 'Polka Dots',      hex: '#1a1a1a' },
        { id: 'Leopard Cherry',  name: 'Leopard Cherry',  desc: 'Wild & Bold',     hex: '#8B1A1A' },
        { id: 'Pink Gingham',    name: 'Pink Gingham',    desc: 'Sweet Checks',    hex: '#E91E8C' },
        { id: 'Wild Zebra',      name: 'Wild Zebra',      desc: 'Animal Print',    hex: '#2C2C2C' },
        { id: 'White Polka',     name: 'White Polka',     desc: 'Hearts & Dots',   hex: '#888888' },
        { id: 'Holiday Cheer',   name: 'Holiday Cheer',   desc: 'Holiday Special', hex: '#B71C1C' },
    ],
    bw: [
        { id: 'Classic Black',   name: 'Classic Black',   desc: 'Minimal Dark',    hex: '#1a1a1a' },
        { id: 'Film Strip',      name: 'Film Strip',      desc: 'Kodak Vibes',     hex: '#3E2723' },
        { id: 'Black Polka',     name: 'Black Polka',     desc: 'Polka Dots',      hex: '#1a1a1a' },
        { id: 'Leopard Cherry',  name: 'Leopard Cherry',  desc: 'Wild & Bold',     hex: '#8B1A1A' },
        { id: 'Pink Gingham',    name: 'Pink Gingham',    desc: 'Sweet Checks',    hex: '#E91E8C' },
        { id: 'Wild Zebra',      name: 'Wild Zebra',      desc: 'Animal Print',    hex: '#2C2C2C' },
        { id: 'White Polka',     name: 'White Polka',     desc: 'Hearts & Dots',   hex: '#888888' },
        { id: 'Holiday Cheer',   name: 'Holiday Cheer',   desc: 'Holiday Special', hex: '#B71C1C' },
    ]
};

// --- FRAME CARD ---
// Card sizes itself to the image — no fixed height, no dead canvas.
const FrameCard = ({ template, isSelected, onClick, filterType }) => {
    const cardRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-80, 80], [2, -2]);
    const rotateY = useTransform(x, [-80, 80], [-2, 2]);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
    };
    const handleMouseLeave = () => { x.set(0); y.set(0); };

    return (
        <motion.div
            ref={cardRef}
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileTap={{ scale: 0.97 }}
            style={{ rotateX, rotateY, perspective: 1000 }}
            initial={{ opacity: 0, y: 16 }}
            animate={{
                opacity: 1,
                y: 0,
                scale: isSelected ? 1.03 : 1,
            }}
            whileHover={{ scale: isSelected ? 1.03 : 1.02 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-shrink-0 snap-start flex flex-col items-center cursor-pointer group z-10"
        >
            {/* Selected glow ring around the image */}
            <AnimatePresence>
                {isSelected && (
                    <motion.div
                        layoutId="selection-ring"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 rounded-xl pointer-events-none z-30"
                        style={{
                            boxShadow: '0 0 0 3px #5B4A3E, 0 0 24px 4px rgba(91,74,62,0.25)',
                            borderRadius: '10px',
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Image — drives the card height naturally */}
            <div className={`
                relative rounded-lg p-2 transition-all duration-500
                ${isSelected ? 'bg-white/70 backdrop-blur-md shadow-[0_20px_50px_-10px_rgba(91,74,62,0.22)]' : 'bg-transparent'}
            `}>
                <img
                    src={`/frames/${filterType}/${template.id}.png`}
                    alt={template.name}
                    className="h-[48vh] w-auto object-contain rounded-sm block"
                    draggable="false"
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentNode.innerHTML += `
                            <div style="height:48vh;width:140px" class="bg-[#E8DED4] flex items-center justify-center border border-[#5B4A3E]/10 rounded">
                                <span class="text-[#5B4A3E]/30 -rotate-90 font-serif italic text-xl">Preview</span>
                            </div>`;
                    }}
                />
                {/* Hover sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-lg" />
                {/* Selected sweep */}
                {isSelected && (
                    <div className="absolute inset-0 rounded-lg pointer-events-none bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.35)_50%,transparent_100%)] bg-[length:300%_100%] sweep-highlight mix-blend-overlay" />
                )}
            </div>

            {/* Label row — flush below image, aligned across all cards */}
            <div className="w-full text-center pt-2.5 pb-1">
                {isSelected ? (
                    <motion.div
                        initial={{ opacity: 0, y: -4, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className="inline-flex items-center gap-1.5 bg-[#5B4A3E] rounded-full px-3 py-1 mb-1.5"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.4, 1] }}
                            transition={{ repeat: Infinity, duration: 1.4 }}
                            className="w-1.5 h-1.5 bg-white rounded-full"
                        />
                        <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-white">Selected</span>
                    </motion.div>
                ) : (
                    <div className="inline-flex items-center gap-1 border border-[#5B4A3E]/20 bg-white/50 group-hover:bg-[#5B4A3E]/10 rounded-full px-3 py-1 mb-1.5 transition-colors">
                        <span className="text-[9px] font-semibold tracking-[0.15em] uppercase text-[#5B4A3E]/70 group-hover:text-[#5B4A3E]">
                            Tap to select
                        </span>
                    </div>
                )}
                <h3 className={`frame-title text-[#5B4A3E] text-sm tracking-wide ${isSelected ? 'font-semibold' : 'font-light opacity-80'}`}>
                    {template.name}
                </h3>
                <p className="frame-subtitle text-[9px] uppercase tracking-[0.15em] text-[#8A8077] mt-0.5">{template.desc}</p>
            </div>
        </motion.div>
    );
};

// --- SWIPE HINT BANNER ---
const SwipeBanner = () => (
    <div className="flex items-center justify-center gap-4">
        {/* Animated chevron arrows */}
        <div className="flex gap-1">
            {[0, 1, 2].map(i => (
                <motion.svg
                    key={i}
                    width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="#5B4A3E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    animate={{ opacity: [0.15, 1, 0.15], x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut', delay: i * 0.18 }}
                >
                    <path d="M9 18l6-6-6-6" />
                </motion.svg>
            ))}
        </div>

        {/* Main pill */}
        <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="bg-[#5B4A3E] text-white rounded-full px-7 py-3 flex items-center gap-3 shadow-[0_6px_24px_rgba(91,74,62,0.3)]"
        >
            {/* Hand swipe icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/>
                <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/>
                <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/>
                <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>
            </svg>
            <span className="text-[13px] font-bold uppercase tracking-[0.22em]">Swipe for more frames</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
        </motion.div>

        {/* Animated chevron arrows */}
        <div className="flex gap-1">
            {[0, 1, 2].map(i => (
                <motion.svg
                    key={i}
                    width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="#5B4A3E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    animate={{ opacity: [0.15, 1, 0.15], x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut', delay: i * 0.18 }}
                >
                    <path d="M9 18l6-6-6-6" />
                </motion.svg>
            ))}
        </div>
    </div>
);

// --- MAIN SELECTOR ---
const TemplateSelector = ({ selected, onSelect, filterType = 'color' }) => {
    const currentTemplates = templates[filterType] || templates.color;
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollRef = useRef(null);
    const nudgeDoneRef = useRef(false);

    // Scroll tracking for counter
    useEffect(() => {
        const handleScroll = () => {
            if (!scrollRef.current) return;
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            const idx = Math.round((scrollLeft / (scrollWidth - clientWidth)) * (currentTemplates.length - 1));
            setCurrentIndex(Math.max(0, Math.min(currentTemplates.length - 1, idx)));
        };
        const ref = scrollRef.current;
        ref?.addEventListener('scroll', handleScroll, { passive: true });
        return () => ref?.removeEventListener('scroll', handleScroll);
    }, [currentTemplates.length]);

    // Auto-nudge on mount: smoothly glide right to reveal more frames, then glide back
    useEffect(() => {
        if (nudgeDoneRef.current) return;
        const ref = scrollRef.current;
        if (!ref) return;

        let rafId = null;
        let cancelled = false;

        const cancelIntro = () => {
            cancelled = true;
            if (rafId) cancelAnimationFrame(rafId);
            ref.style.scrollSnapType = '';
            nudgeDoneRef.current = true;
        };

        ref.addEventListener('pointerdown', cancelIntro, { once: true });
        ref.addEventListener('wheel', cancelIntro, { once: true });

        const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const animateScroll = (from, to, duration, onComplete) => {
            const start = performance.now();
            const step = (now) => {
                if (cancelled) return;
                const progress = Math.min(1, (now - start) / duration);
                ref.scrollLeft = from + (to - from) * easeInOutCubic(progress);
                if (progress < 1) {
                    rafId = requestAnimationFrame(step);
                } else if (onComplete) {
                    onComplete();
                }
            };
            rafId = requestAnimationFrame(step);
        };

        const startTimer = setTimeout(() => {
            if (cancelled) return;
            const maxScroll = ref.scrollWidth - ref.clientWidth;
            const target = Math.min(340, maxScroll);
            if (target <= 20) return;

            ref.style.scrollSnapType = 'none';
            animateScroll(0, target, 850, () => {
                setTimeout(() => {
                    if (cancelled) return;
                    animateScroll(target, 0, 750, () => {
                        ref.style.scrollSnapType = '';
                        nudgeDoneRef.current = true;
                    });
                }, 300);
            });
        }, 650);

        return () => {
            cancelled = true;
            clearTimeout(startTimer);
            if (rafId) cancelAnimationFrame(rafId);
            ref.style.scrollSnapType = '';
            ref.removeEventListener('pointerdown', cancelIntro);
            ref.removeEventListener('wheel', cancelIntro);
        };
    }, []);

    const goToIndex = (index) => {
        if (!scrollRef.current) return;
        // Scroll to the nth card using its offsetLeft
        const cards = scrollRef.current.querySelectorAll('.snap-start');
        if (cards[index]) {
            scrollRef.current.scrollTo({ left: cards[index].offsetLeft - 32, behavior: 'smooth' });
        }
    };

    return (
        <div className="w-full h-full flex flex-col justify-center">
            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-3 px-6 mb-3">
                <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5B4A3E]">2. Choose Your Frame</span>
                    <span className="type-label text-[#5B4A3E]/40">{currentIndex + 1} / {currentTemplates.length}</span>
                </div>

                {/* Prominent Tap Guidance */}
                <motion.div
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                    className="flex items-center gap-2 bg-[#5B4A3E]/10 border border-[#5B4A3E]/25 rounded-full px-4 py-1.5 shadow-sm"
                >
                    <span className="text-sm leading-none">👆</span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5B4A3E]">
                        Tap any frame below to select
                    </span>
                </motion.div>
            </div>

            {/* Scroll area — sizes to content so there is no dead blank space below */}
            <div className="w-full relative">
                {/* Right fade — always visible to suggest more */}
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#F6F2EB] via-[#F6F2EB]/75 to-transparent z-20 pointer-events-none" />

                <div
                    ref={scrollRef}
                    className="w-full overflow-x-auto overflow-y-hidden flex items-start gap-5 snap-x snap-mandatory no-scrollbar pl-6 pr-32 py-6"
                >
                    {currentTemplates.map((t) => (
                        <FrameCard
                            key={t.id}
                            template={t}
                            isSelected={selected === t.id}
                            onClick={() => onSelect(t.id)}
                            filterType={filterType}
                        />
                    ))}
                </div>
            </div>

            {/* Footer — sits snug right below the frames */}
            <div className="flex flex-col items-center gap-3 pt-2 pb-2 px-4">
                {/* Pagination dots */}
                <div className="flex items-center gap-3">
                    {currentTemplates.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToIndex(index)}
                            className={`pagination-dot ${currentIndex === index ? 'pagination-dot-active' : ''}`}
                            aria-label={`Go to frame ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Swipe banner */}
                <SwipeBanner />
            </div>
        </div>
    );
};

export default TemplateSelector;
