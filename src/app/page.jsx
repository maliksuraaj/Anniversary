"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import LoaderScreen from "@/components/screens/LoaderScreen"
import IntroScreen from "@/components/screens/IntroScreen"
import AnniversaryScreen from "@/components/screens/AnniversaryScreen"
import MiniGameScreen from "@/components/screens/MiniGameScreen"
import PhotoGalleryScreen from "@/components/screens/PhotoGalleryScreen"
import MessageScreen from "@/components/screens/MessageScreen"
import BackgroundMusic from "@/components/BackgroundMusic"

export default function AnniversaryApp() {
  const [currentScreen, setCurrentScreen] = useState("loader")
  const [musicStarted, setMusicStarted] = useState(false)

  const goToIntro = () => setCurrentScreen("intro")
  const goToAnniversary = () => setCurrentScreen("anniversary")
  const goToGame = () => setCurrentScreen("game")
  const goToGallery = () => setCurrentScreen("gallery")
  const goToMessage = () => setCurrentScreen("message")

  const startMusic = () => {
    setMusicStarted(true)
    goToAnniversary()
  }

  return (
    <div className="relative min-h-screen bg-linear-to-br from-pink-100 via-rose-100 to-purple-100 overflow-hidden">

      {musicStarted && <BackgroundMusic shouldPlay={musicStarted} />}

      <AnimatePresence mode="wait">
        {currentScreen === "loader" && <LoaderScreen key="loader" onComplete={goToIntro} />}
        {currentScreen === "intro" && <IntroScreen key="intro" onStartMusic={startMusic} />}
        {currentScreen === "anniversary" && <AnniversaryScreen key={Date.now()} onNext={goToGame} />}
        {currentScreen === "game" && <MiniGameScreen key="game" onComplete={goToGallery} />}
        {currentScreen === "gallery" && <PhotoGalleryScreen key="gallery" onNext={goToMessage} />}
        {currentScreen === "message" && <MessageScreen key="message" />}
      </AnimatePresence>

      {/* Watermark */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="fixed bottom-4 right-4 text-[13px] text-black/40 pointer-events-none z-[9999] font-light select-none"
      >
        @Suraaj.Malik
      </motion.div>
    </div>
  )
}