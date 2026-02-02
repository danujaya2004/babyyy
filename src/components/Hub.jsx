import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../config';
import { Trees, Cloud, Waves, Flower2, Mountain, Lock, CheckCircle, Image as ImageIcon, Heart } from 'lucide-react';
import { MiniGameModal } from './MiniGameModal';

const icons = {
    forest: Trees,
    sky: Cloud,
    ocean: Waves,
    garden: Flower2,
    cave: Mountain,
};

export function Hub({ crystals, onOpenGallery, onOpenReveal, onCollectCrystal }) {
    const [selectedLocation, setSelectedLocation] = useState(null);

    const allCollected = config.locations.every(loc => crystals.includes(loc.id));

    return (
        <div style={{
            minHeight: '100vh',
            padding: '40px 20px',
            background: 'linear-gradient(to bottom, #fff0f5, #e0e7ff)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
            <header style={{ width: '100%', maxWidth: '600px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '1.5rem', color: '#701a75', margin: 0 }}>Adventure Map</h2>
                <div style={{ background: 'white', padding: '10px 20px', borderRadius: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', display: 'flex', gap: '5px', alignItems: 'center' }}>
                    <Heart size={20} fill={allCollected ? "#ff4d4d" : "none"} color="#ff4d4d" />
                    <span style={{ fontWeight: 'bold', color: '#ff4d4d' }}>{crystals.length} / 5</span>
                </div>
            </header>

            {/* Map Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '20px',
                width: '100%',
                maxWidth: '600px',
                marginBottom: '40px'
            }}>
                {config.locations.map((loc, index) => {
                    const Icon = icons[loc.type] || Trees;
                    const isCollected = crystals.includes(loc.id);

                    return (
                        <motion.button
                            key={loc.id}
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedLocation(loc)}
                            disabled={isCollected}
                            style={{
                                background: isCollected ? '#e0e7ff' : 'white',
                                border: 'none',
                                borderRadius: '20px',
                                padding: '20px',
                                height: '160px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                                position: 'relative',
                                cursor: isCollected ? 'default' : 'pointer',
                                opacity: isCollected ? 0.8 : 1
                            }}
                        >
                            {isCollected && (
                                <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
                                    <CheckCircle size={24} color="#4ade80" fill="#dcfce7" />
                                </div>
                            )}

                            <div style={{
                                background: isCollected ? 'white' : '#fff0f5',
                                padding: '15px',
                                borderRadius: '50%',
                                marginBottom: '15px',
                                color: isCollected ? '#c7ceea' : '#ff9aa2'
                            }}>
                                <Icon size={32} />
                            </div>
                            <span style={{ fontWeight: '600', color: '#555', fontSize: '0.9rem' }}>{loc.name}</span>
                        </motion.button>
                    );
                })}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '20px', flexDirection: 'column', width: '100%', maxWidth: '300px' }}>
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    onClick={onOpenGallery}
                    style={{
                        background: 'white',
                        border: '2px solid #ffb7b2',
                        padding: '15px',
                        borderRadius: '15px',
                        color: '#ff9aa2',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px'
                    }}
                >
                    <ImageIcon size={20} /> Our Memories
                </motion.button>

                {allCollected && (
                    <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        onClick={onOpenReveal}
                        style={{
                            background: 'linear-gradient(45deg, #f472b6, #c084fc)',
                            border: 'none',
                            padding: '15px',
                            borderRadius: '15px',
                            color: 'white',
                            fontWeight: 'bold',
                            boxShadow: '0 4px 20px rgba(192, 132, 252, 0.4)',
                            fontSize: '1.2rem',
                            marginTop: '20px'
                        }}
                    >
                        ✨ Enter the Mysterious Portal
                    </motion.button>
                )}
            </div>

            <AnimatePresence>
                {selectedLocation && (
                    <MiniGameModal
                        location={selectedLocation}
                        onClose={() => setSelectedLocation(null)}
                        onComplete={() => {
                            onCollectCrystal(selectedLocation.id);
                            setSelectedLocation(null);
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
