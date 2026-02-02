import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gem } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ForestGame, SkyGame, OceanGame, GardenGame, CaveGame } from './MiniGames/GameLogic';

const gameMap = {
    forest: ForestGame,
    sky: SkyGame,
    ocean: OceanGame,
    garden: GardenGame,
    cave: CaveGame
};

const storyMap = {
    forest: "The Whispering Forest is dense, but love always finds a way. Find the heart hidden among the trees.",
    sky: "High in the Starry Sky, memories float like clouds. Match the pairs to clear the mist.",
    ocean: "The Crystal Ocean has a rhythm of its own. Pop the bubbles to catch the beat of my heart.",
    garden: "The Secret Garden has withered. Your touch can bring the flowers back to life.",
    cave: "Deep in the Dream Cave, trust your intuition. Choose the path that calls to you."
};

export function MiniGameModal({ location, onClose, onComplete }) {
    const [showLove, setShowLove] = useState(false);

    const GameComponent = gameMap[location.type];

    const handleWin = () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
        setShowLove(true);
        setTimeout(() => {
            onComplete();
        }, 2500);
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(5px)'
        }}>
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                style={{
                    background: 'white',
                    padding: '30px',
                    borderRadius: '25px',
                    width: '90%',
                    maxWidth: '500px',
                    position: 'relative',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}
            >
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: '15px', right: '15px', border: 'none', background: 'transparent' }}
                >
                    <X size={24} color="#aaa" />
                </button>

                {!showLove ? (
                    <>
                        <h2 style={{ textAlign: 'center', color: '#ff9aa2', margin: '0 0 10px 0' }}>{location.name}</h2>
                        <p style={{ textAlign: 'center', color: '#666', marginBottom: '20px', lineHeight: 1.5 }}>
                            {storyMap[location.type]}
                        </p>

                        <div style={{ minHeight: '300px' }}>
                            {GameComponent ? <GameComponent onWin={handleWin} /> : <p>Game not found</p>}
                        </div>
                    </>
                ) : (
                    <div style={{
                        height: '400px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <motion.div
                            initial={{ scale: 0, rotate: 0 }}
                            animate={{ scale: 1.5, rotate: 360 }}
                            transition={{ duration: 1, type: "spring" }}
                        >
                            <Gem size={80} color="#f472b6" fill="#fbcfe8" />
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            style={{ color: '#db2777', marginTop: '30px' }}
                        >
                            Crystal Collected!
                        </motion.h2>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
