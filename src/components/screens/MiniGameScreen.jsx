"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import ScreenContainer from "../ScreenContainer"
import confetti from "canvas-confetti"
import { NAME } from "@/data"

export default function MiniGameScreen({ onComplete }) {
    const [score, setScore] = useState(0)
    const [timeLeft, setTimeLeft] = useState(15)
    const [gameStarted, setGameStarted] = useState(false)
    const [gameWon, setGameWon] = useState(false)
    const [fishes, setFishes] = useState([])
    const gameAreaRef = useRef(null)
    const fishIdRef = useRef(0)

    const targetScore = 8

    useEffect(() => {
        if (!gameStarted || gameWon) return

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    setGameStarted(false)
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [gameStarted, gameWon])

    useEffect(() => {
        if (!gameStarted || gameWon) return

        const spawnFish = () => {
            if (!gameAreaRef.current) return

            const gameArea = gameAreaRef.current.getBoundingClientRect()
            const fishSize = 60
            const padding = 20
            const maxX = gameArea.width - fishSize - padding
            const maxY = gameArea.height - fishSize - padding

            const newFish = {
                id: fishIdRef.current++,
                x: padding + Math.random() * maxX,
                y: padding + Math.random() * maxY,
                scale: 1,
            }

            setFishes((prev) => [...prev, newFish])

            setTimeout(() => {
                setFishes((prev) => prev.filter((fish) => fish.id !== newFish.id))
            }, 4000)
        }

        const spawnInterval = setInterval(spawnFish, 1200)
        return () => clearInterval(spawnInterval)
    }, [gameStarted, gameWon])

    useEffect(() => {
        if (score >= targetScore) {
            const colors = ["#4fa8ff", "#4fd1ff", "#00bfff", "#7fdbff", "#3399ff"];
            const count = 200
            const defaults = { origin: { y: 0.8 }, colors }

            function fire(particleRatio, opts) {
                confetti({
                    ...defaults,
                    ...opts,
                    particleCount: Math.floor(count * particleRatio),
                })
            }

            fire(0.25, { spread: 26, startVelocity: 60, scalar: 1.1 })
            fire(0.2, { spread: 60, scalar: 0.9 })
            fire(0.35, { spread: 100, decay: 0.92, scalar: 1 })
            fire(0.1, { spread: 120, startVelocity: 30, decay: 0.93, scalar: 1.3 })
            fire(0.1, { spread: 140, startVelocity: 50, scalar: 1.2 })

            setGameWon(true)
            setGameStarted(false)
        }
    }, [score])

    const handleFishClick = (fishId) => {
        setFishes((prev) => prev.filter((fish) => fish.id !== fishId))
        setScore((prev) => prev + 1)
    }

    const startGame = () => {
        setGameStarted(true)
        setScore(0)
        setTimeLeft(15)
        setGameWon(false)
        setFishes([])
    }

    const resetGame = () => {
        setGameStarted(false)
        setScore(0)
        setTimeLeft(15)
        setGameWon(false)
        setFishes([])
    }

    return (
        <ScreenContainer>
            <div className="text-center max-w-xl mx-auto w-full">
                <motion.div layout>
                    <motion.h1
                        className="text-4xl md:text-5xl font-bold text-blue-400 mb-4 leading-tight"
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        Catch the Fishes
                    </motion.h1>

                    <motion.p
                        className="text-lg mb-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        Tap {targetScore} fishes to unlock something special 🐟
                    </motion.p>
                </motion.div>

                {!gameStarted && !gameWon && (
                    <motion.div
                        className="mb-6"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        <button
                            onClick={startGame}
                            className="px-8 py-4 bg-blue-400 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
                        >
                            Start Game
                        </button>
                    </motion.div>
                )}

                {gameStarted && (
                    <motion.div className="mb-4 flex justify-center gap-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div className="text-blue-400/80">
                            Fishes:{" "}
                            <span className="text-blue-400 font-bold text-xl">
                                {score}/{targetScore}
                            </span>
                        </div>
                        <div className="text-purple-400/80">
                            Time: <span className="text-purple-400 font-bold text-xl">{timeLeft}s</span>
                        </div>
                    </motion.div>
                )}

                <motion.div
                    layout
                    ref={gameAreaRef}
                    className="relative w-full h-80 md:h-96 bg-gradient-to-br from-blue-200/50 to-blue-300/40 backdrop-blur-2xl rounded-2xl border-2 border-blue-500/30 overflow-hidden mb-6 touch-none"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                >
                    {gameStarted && (
                        <>
                            {fishes.map((fish) => (
                                <motion.button
                                    key={fish.id}
                                    className="absolute text-blue-400 hover:text-blue-500/80 transition-colors duration-200 cursor-pointer select-none touch-manipulation h-fit w-fit"
                                    style={{
                                        left: fish.x,
                                        top: fish.y,
                                        fontSize: "3rem",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                    exit={{ opacity: 0, scale: 0, rotate: 180 }}
                                    whileHover={{ scale: 1.2 }}
                                    whileTap={{ scale: 0.8 }}
                                    onClick={() => handleFishClick(fish.id)}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                >
                                    🐟
                                </motion.button>
                            ))}
                        </>
                    )}

                    {!gameStarted && !gameWon && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <p className={`text-blue-400 text-lg ${timeLeft === 0 && score < targetScore && "opacity-0"}`}>Ready to catch some fishes?</p>
                        </div>
                    )}

                    {timeLeft === 0 && score < targetScore && (
                        <motion.div
                            className="absolute inset-0 bg-blue-200/70 backdrop-blur-2xl flex flex-col items-center justify-center rounded-2xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <p className="text-blue-400 text-2xl font-bold mb-4">Time's Up!</p>
                            <p className="mb-4">You caught {score} fishes</p>
                            <button
                                onClick={resetGame}
                                className="px-6 py-3 bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-full font-semibold hover:scale-105 active:scale-95 transition-transform duration-200"
                            >
                                Try Again
                            </button>
                        </motion.div>
                    )}
                </motion.div>

                {gameWon && (
                    <motion.div
                        className="text-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                    >
                        <motion.h2
                            className="text-3xl font-bold text-blue-400 mb-4"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 0.5, repeat: 3 }}
                        >
                            Wow! Never knew chutku is into gaming
                        </motion.h2>
                        <p className="mb-6">Yayyy! You caught them all, {NAME} ❤️🐟✨</p>
                        <button
                            onClick={onComplete}
                            className="px-8 py-4 bg-rose-400 hover:bg-rose-500/80 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
                        >
                            Ghar Chalen (ifykyk) Ya Gallery ? Gallery Chalte Hn
                        </button>
                    </motion.div>
                )}
            </div>
        </ScreenContainer>
    )
}