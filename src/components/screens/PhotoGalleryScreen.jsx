"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from "swiper/react"
import { EffectCreative, Navigation } from "swiper/modules"
import "swiper/css"
import "swiper/css/effect-creative"
import "swiper/css/navigation"
import ScreenContainer from '../ScreenContainer';
import { photos, photoScreenHeading } from '@/data';

export default function PhotoGalleryScreen({ onNext }) {

    return (
        <ScreenContainer>
            <motion.section
                className="flex items-center justify-center px-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <div className="max-w-4xl mx-auto flex flex-col items-center justify-center w-full">
                    <motion.h1
                        className="text-4xl md:text-6xl font-bold text-pink-400 mb-6 text-balance text-center leading-tight"
                    >
                        {photoScreenHeading}
                    </motion.h1>

                    {/* photo gallery */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="w-full max-w-sm mb-4 relative z-10"
                    >
                        <Swiper
                            grabCursor={true}
                            effect="creative"
                            creativeEffect={{
                                prev: {
                                    shadow: true,
                                    translate: ["-20%", 0, -1],
                                },
                                next: {
                                    translate: ["100%", 0, 0],
                                },
                            }}
                            navigation={true}
                            modules={[EffectCreative, Navigation]}
                            className="w-80 h-100 md:w-90 md:h-110 rounded-3xl premium-photo-swiper"
                        >
                            {photos.map((photo, index) => (
                                <SwiperSlide key={index}>
                                    <motion.div
                                        className="w-full h-full bg-gradient-to-br from-pink-300 via-purple-300 to-rose-300 rounded-3xl p-3 shadow-2xl relative overflow-hidden"
                                        transition={{ duration: 0.3 }}
                                    >
                                        {/* frame effect */}
                                        <div className="w-full h-full bg-white rounded-2xl overflow-hidden shadow-xl relative">
                                            <img loading='lazy' src={photo} alt="Memory" className="w-full h-full object-cover" />

                                            {/* overlay effects */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10 pointer-events-none"></div>
                                        </div>
                                    </motion.div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </motion.div>

                    <motion.button
                        onClick={onNext}
                        className="relative px-8 py-4 bg-pink-400 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex mx-auto mt-6"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span className="relative z-10">Read to read something boring?</span>
                    </motion.button>
                </div>
            </motion.section>
        </ScreenContainer>
    );
};