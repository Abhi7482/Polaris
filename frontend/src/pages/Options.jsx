import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import Button from '../components/Button';
import TemplateSelector from '../components/TemplateSelector';
import { useSession } from '../context/SessionContext';

// --- MICRO-INTERACTION HELPERS ---

const FilterButton = ({ isSelected, onClick, label, sublabel, swatch }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-50, 50], [4, -4]);
    const rotateY = useTransform(x, [-50, 50], [-4, 4]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
    };
    const handleMouseLeave = () => { x.set(0); y.set(0); };

    return (
        <motion.button
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileTap={{ scale: 0.97 }}
            style={{ rotateX, rotateY, perspective: 1000 }}
            animate={{ scale: isSelected ? 1.03 : 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={`
                relative w-full rounded-2xl border-2 transition-all duration-500 overflow-hidden
                flex flex-col items-center justify-center gap-2.5 py-5 px-3 min-h-[104px] frame-card-touch
                ${isSelected
                    ? 'border-[#5B4A3E] bg-[#5B4A3E] text-white shadow-[0_12px_40px_rgba(91,74,62,0.3)]'
                    : 'border-[#E8DED4] bg-white/40 text-[#5B4A3E] hover:border-[#5B4A3E]/40 hover:bg-white/70'}
            `}
        >
            {/* Visual Swatch */}
            {swatch}

            {/* Label */}
            <div className="text-center">
                <div className={`text-base font-semibold tracking-wide ${isSelected ? 'text-white' : 'text-[#5B4A3E]'}`}>{label}</div>
                <div className={`text-[11px] font-medium mt-0.5 ${isSelected ? 'text-white/70' : 'text-[#8A8077]'}`}>{sublabel}</div>
            </div>

            {/* Selected check */}
            {isSelected && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute top-2.5 right-2.5 w-5 h-5 bg-white/25 rounded-full flex items-center justify-center"
                >
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 6l3 3 5-5"/>
                    </svg>
                </motion.div>
            )}
        </motion.button>
    );
};

const Options = () => {
    const navigate = useNavigate();
    const { options, updateOptions } = useSession();

    const playFeedback = () => {
        // audio logic placeholder
    };

    const handleOptionSelect = (key, value) => {
        playFeedback();
        updateOptions({ [key]: value });
    };

    const handleContinue = () => {
        playFeedback();
        navigate('/capture');
    };

    return (
        <div className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#F6F2EB]">

            {/* --- 1. AMBIENT BACKGROUND SYSTEM --- */}
            <div className="bg-noise-fine" />

            <div className="absolute top-[-15%] right-[-5%] w-[900px] h-[900px] bg-gradient-to-b from-[#CBBFAF] to-transparent opacity-20 blur-[120px] rounded-full animate-drift pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-gradient-to-t from-[#E8DED4] to-transparent opacity-30 blur-[100px] rounded-full animate-drift-delayed pointer-events-none" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-gradient-to-t from-white/40 to-transparent blur-3xl pointer-events-none" />

            {/* --- 2. EDITORIAL CONTENT GRID --- */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full max-w-[1800px] h-full flex flex-col lg:flex-row p-8 lg:p-16 gap-16 lg:gap-24"
            >

                {/* --- LEFT PANEL: CURATION CONTROLS --- */}
                <div className="lg:w-[420px] flex flex-col justify-center h-full z-20">

                    <div className="mb-12 relative">
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 1 }}
                            className="absolute -left-4 top-0 w-1 h-24 bg-[#5B4A3E]"
                        />
                        <h1 className="type-hero text-7xl lg:text-8xl text-[#5B4A3E] leading-[0.85]">
                            Visual<br />
                            <span className="font-normal italic font-serif">Identity.</span>
                        </h1>
                        <div className="mt-6 flex items-center gap-4">
                            <span className="h-px w-12 bg-[#8A8077]/30"></span>
                            <p className="type-label">Step 01 / Curation</p>
                        </div>
                    </div>

                    <div className="glass-optical rounded-3xl p-7 space-y-6 chromatic-edge backdrop-blur-3xl">
                        <div className="space-y-4">
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#5B4A3E]">1. Photo Style</label>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <FilterButton
                                    label="Color"
                                    sublabel="Full Vibrant Color"
                                    swatch={
                                        <div
                                            className="w-7 h-7 rounded-full shadow-inner ring-2 ring-white/50"
                                            style={{ background: 'conic-gradient(from 45deg, #E07A5F, #F2CC8F, #81B29A, #5B8FB9, #E07A5F)' }}
                                        />
                                    }
                                    isSelected={options.filter === 'color'}
                                    onClick={() => handleOptionSelect('filter', 'color')}
                                />
                                <FilterButton
                                    label="B & W"
                                    sublabel="Black & White"
                                    swatch={
                                        <div
                                            className="w-7 h-7 rounded-full shadow-inner ring-2 ring-white/50"
                                            style={{ background: 'linear-gradient(135deg, #1a1a1a 50%, #f5f5f5 50%)' }}
                                        />
                                    }
                                    isSelected={options.filter === 'bw'}
                                    onClick={() => handleOptionSelect('filter', 'bw')}
                                />
                            </div>
                        </div>

                        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#8A8077]/20 to-transparent" />

                        <div className="flex items-center justify-center gap-2.5 text-[#5B4A3E] bg-[#5B4A3E]/5 rounded-xl py-2.5 px-3">
                            <span className="text-sm">👉</span>
                            <p className="text-xs font-medium leading-snug">
                                <span className="font-bold">2. Tap any frame</span> on the right to select it
                            </p>
                        </div>
                    </div>

                    <div className="mt-12">
                        <Button
                            onClick={handleContinue}
                            whileTap={{ scale: 0.98 }}
                            className="btn-magnetic w-full py-7 min-h-[48px] rounded-full text-lg font-medium tracking-[0.15em] uppercase bg-[#5B4A3E] text-[#F6F2EB] shadow-[0_20px_40px_-10px_rgba(91,74,62,0.3)] hover:shadow-[0_25px_50px_-10px_rgba(91,74,62,0.4)] frame-card-touch"
                        >
                            Enter Booth
                        </Button>
                    </div>
                </div>

                {/* --- RIGHT PANEL: IMMERSIVE GALLERY --- */}
                <div className="flex-1 min-w-0 h-full flex items-center relative">
                    <div className="absolute inset-0 bg-white/20 rounded-[4rem] -z-10 blur-3xl" />

                    <div className="w-full h-[85vh] relative flex flex-col">
                        <TemplateSelector
                            selected={options.frame}
                            onSelect={(id) => handleOptionSelect('frame', id)}
                            filterType={options.filter}
                        />
                    </div>
                </div>

            </motion.div>
        </div>
    );
};

export default Options;