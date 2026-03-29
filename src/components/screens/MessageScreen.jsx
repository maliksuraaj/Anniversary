"use client"

import { useState } from "react"
import { motion, AnimatePresence, spring } from "framer-motion"
import ScreenContainer from "../ScreenContainer"
import { cardText, messageScreenHeading, specialMessage } from "@/data"

export default function MessageScreen() {
    const [showOverlay, setShowOverlay] = useState(false)
    const [floatingHearts, setFloatingHearts] = useState([])

    const handleCardClick = () => {
        setShowOverlay(true)
    }

    const closeOverlay = () => {
        setShowOverlay(false)
    }

    const sendLove = () => {
        const newHearts = Array.from({ length: 10 }, (_, i) => ({
            id: Date.now() + i,
            x: Math.random() * 100,
            y: Math.random() * 100,
        }))
        setFloatingHearts((prev) => [...prev, ...newHearts])

        setTimeout(() => {
            setFloatingHearts((prev) => prev.filter((heart) => !newHearts.some((newHeart) => newHeart.id === heart.id)))
        }, 3000)
    }

    const heartColors = ["#ff5c82", "#ff88a8", "#c38bff"];

    return (
        <ScreenContainer>
            <div className="w-full max-w-4xl mx-auto text-center relative">
                <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h1
                        className="text-4xl md:text-5xl font-bold text-purple-400 mb-4 text-balance leading-tight"
                    >
                        {messageScreenHeading}
                    </motion.h1>
                </motion.div>

                <motion.div
                    className="relative group mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <motion.div
                        whileHover={{ scale: 1.05, rotateY: 5 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.5 }}
                        onClick={handleCardClick}
                        className="max-w-80 max-h-60 mx-auto bg-gradient-to-br from-purple-200/60 via-pink-200/50 to-purple-200/60 backdrop-blur-lg rounded-2xl border-2 border-purple-400/50 shadow-xl relative overflow-hidden cursor-pointer">
                        <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-300/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                        <div className="flex flex-col items-center justify-center h-full p-6">
                            <motion.div
                                className="text-6xl mb-4"
                                animate={{
                                    scale: [1, 1.2, 1],
                                    rotate: [0, 5, -5, 0],
                                }}
                                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                            >
                                💕
                            </motion.div>

                            <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
                                {cardText}
                            </h3>

                            <p className="text-sm">Click here ,Arre karo na😫</p>
                        </div>
                    </motion.div>
                </motion.div>

                <AnimatePresence>
                    {showOverlay && (
                        <motion.div
                            className="fixed inset-0 bg-black/20 flex items-center justify-center p-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: .5 }}
                            exit={{ opacity: 0 }}
                            onClick={closeOverlay}
                        >
                            <motion.div
                                className="w-full max-w-2xl bg-gradient-to-b from-purple-200 via-rose-100 to-pink-200 rounded-2xl shadow-xl border-2 border-purple-400/50 p-8 relative"
                                initial={{ scale: 0.8, opacity: 0, y: 50 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.8, opacity: 0, y: 50 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    onClick={closeOverlay}
                                    className="absolute top-4 right-4 text-pink-400 hover:text-pink-500/80 text-2xl"
                                >
                                    ×
                                </button>

                                <div className="text-center mb-6">
                                    <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
                                        Happy Week Worth Of Love!
                                    </h3>
                                    <p className="text-purple-500/80">Got something right here for you ♥</p>
                                </div>

                                <div
                                    className="h-80 overflow-y-auto pr-4 mb-6"
                                >
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: .5, duration: 1.5 }}
                                        className="text-sm leading-relaxed text-left whitespace-pre-line">
                                        {specialMessage}
                                    </motion.div>
                                </div>

                                <motion.div
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.5, type: spring }}
                                    className="text-center">
                                    <motion.button
                                        onClick={sendLove}
                                        className="group relative px-8 py-4 bg-purple-400 hover:bg-purple-500/80 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex items-center mx-auto gap-1 hover:scale-105"
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <span className="relative z-10">Send Love</span> <span className="text-2xl">♥</span>
                                    </motion.button>
                                </motion.div>

                                <AnimatePresence>
                                    {floatingHearts.map((heart) => (
                                        <motion.div
                                            key={heart.id}
                                            className="absolute text-4xl pointer-events-none z-[60]"
                                            style={{
                                                color: heartColors[Math.floor(Math.random() * heartColors.length)],
                                                left: `${heart.x}%`,
                                                top: `${heart.y}%`,
                                            }}
                                            initial={{ opacity: 0, scale: 0, y: 0 }}
                                            animate={{
                                                opacity: [0, 1, 1, 0],
                                                scale: [0, 1.2, 1, 0.8],
                                                y: [-50, -100, -150],
                                                rotate: [0, 15, -15, 0],
                                            }}
                                            exit={{ opacity: 0, scale: 0 }}
                                            transition={{ duration: 3, ease: "easeOut" }}
                                        >
                                            ♥
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </ScreenContainer>
    )
}
