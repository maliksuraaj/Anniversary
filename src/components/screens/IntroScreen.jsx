"use client"

import { motion } from "framer-motion"
import ScreenContainer from "../ScreenContainer"
import { firstHeading, firstSubtext } from "@/data"

export default function IntroScreen({ onStartMusic }) {
    return (
        <ScreenContainer>
            <div className="text-center max-w-2xl mx-auto">

                <motion.div
                    className="mb-6"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <motion.h1
                        className="text-5xl md:text-6xl font-bold text-pink-400 mb-4 leading-tight"
                    >
                        {firstHeading}
                    </motion.h1>
                </motion.div>

                <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    <div className="w-36 h-36 md:w-40 md:h-40 mx-auto rounded-full 
                                    bg-pink-300/10 backdrop-blur-md border-2
                                    border-pink-300/30 drop-shadow-2xl
                                    flex items-center justify-center">
                        <img
                            loading="lazy"
                            src="/gifs/intro.gif"
                            alt="Cute romantic illustration"
                            className="w-28 md:w-32 object-cover"
                        />
                    </div>
                </motion.div>

                {/* Subtext */}
                <motion.p
                    className="text-xl md:text-2xl mb-12 font-medium"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                >
                    {firstSubtext}
                </motion.p>

                {/* Button */}
                <motion.button
                    onClick={onStartMusic}
                    className="relative px-8 py-4 bg-pink-400 text-white hover:bg-pink-500/80
                               rounded-full font-semibold text-lg shadow-md
                               hover:shadow-xl transition-all duration-300 overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1}}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                  

                    <span className="relative z-10 flex items-center gap-2">
                        Your week long journey of surviving me
                    </span>
                </motion.button>
            </div>
        </ScreenContainer>
    )
}
