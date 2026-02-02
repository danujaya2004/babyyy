import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { config } from '../config';
import { Heart } from 'lucide-react';

export function ValentineReveal({ onBack }) {
    const [stage, setStage] = useState('portal'); // portal, question, success
    const [noCount, setNoCount] = useState(0);
    const [yesScale, setYesScale] = useState(1);
    const [noStyle, setNoStyle] = useState({});
    const containerRef = useRef(null);

    // Fireworks effect when stage is 'success'
    useEffect(() => {
        if (stage === 'success') {
            const duration = 15 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

            const randomInRange = (min, max) => Math.random() * (max - min) + min;

            const interval = setInterval(function () {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                const particleCount = 50 * (timeLeft / duration);
                // since particles fall down, start a bit higher than random
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
            }, 250);

            return () => clearInterval(interval);
        }
    }, [stage]);

    const handlePortalOpen = () => {
        // Play sound?
        setStage('question');
    };

    const handleNoClick = () => {
        setNoCount(prev => prev + 1);
        setYesScale(prev => prev + 0.2);

        // Move "No" button
        const randomX = Math.random() * 200 - 100; // -100 to 100
        const randomY = Math.random() * 200 - 100;

        setNoStyle({
            position: 'absolute',
            transform: `translate(${randomX}px, ${randomY}px)`,
            transition: 'all 0.2s ease'
        });
    };

    const handleYesClick = () => {
        setStage('success');
    };

    const getNoText = () => {
        const texts = [
            "No",
            "Are you sure?",
            "Really sure?",
            "Pookie please? 🥺",
            "Don't do this!",
            "I'm gonna cry...",
            "You're breaking my heart! 💔"
        ];
        return texts[Math.min(noCount, texts.length - 1)];
    };

    if (stage === 'portal') {
        return (
            <div style={{ height: '100vh', background: 'black', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', overflow: 'hidden' }}>
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 2 }}
                    style={{ position: 'relative' }}
                >
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        style={{
                            width: '300px', height: '300px',
                            background: 'conic-gradient(from 0deg, #ff9aa2, #c084fc, #ff9aa2)',
                            borderRadius: '50%',
                            filter: 'blur(20px)',
                            opacity: 0.7
                        }}
                    />
                    <button
                        onClick={handlePortalOpen}
                        style={{
                            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                            background: 'transparent', border: '2px solid white', color: 'white',
                            padding: '20px 40px', borderRadius: '30px',
                            fontSize: '1.5rem', cursor: 'pointer',
                            textShadow: '0 0 10px white',
                            boxShadow: '0 0 20px rgba(255,255,255,0.5)'
                        }}
                    >
                        Enter Portal
                    </button>
                </motion.div>
                <p style={{ marginTop: '20px', color: '#ccc' }}>5/5 Crystals Collected</p>
            </div>
        );
    }

    if (stage === 'success') {
        return (
            <div style={{ padding: '20px', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#ffe4e6', textAlign: 'center' }}>
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
                >
                    <h1 style={{ fontSize: '3rem', color: '#db2777' }}>{config.celebrationMessage}</h1>
                    <p style={{ fontSize: '1.5rem', color: '#888' }}>You are my greatest adventure. ❤️</p>
                    <div style={{ marginTop: '30px', width: '100%', maxWidth: '400px', pointerEvents: 'none', margin: '30px auto 0' }}>
                        <video
                            src="/assets/final-video.mp4"
                            autoPlay
                            muted
                            loop
                            playsInline
                            style={{ width: '100%', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.2)' }}
                        />
                    </div>
                    <button onClick={onBack} style={{ marginTop: '30px', padding: '10px 20px', border: 'none', background: 'white', borderRadius: '20px', color: '#db2777' }}>Back to Map</button>
                </motion.div>
            </div>
        );
    }

    return (
        <div ref={containerRef} style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#fff0f5', overflow: 'hidden', padding: '20px' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 style={{ fontSize: '2.5rem', color: '#db2777', textAlign: 'center', marginBottom: '50px' }}>
                    {config.recipientName},<br />{config.finalMessage}
                </h1>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', position: 'relative', height: '200px' }}>
                    <motion.button
                        onClick={handleYesClick}
                        animate={{ scale: yesScale }}
                        whileHover={{ scale: yesScale * 1.1 }}
                        whileTap={{ scale: yesScale * 0.9 }}
                        style={{
                            background: '#4ade80',
                            color: 'white',
                            border: 'none',
                            padding: '15px 40px',
                            fontSize: '1.5rem',
                            borderRadius: '50px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            boxShadow: '0 4px 15px rgba(74, 222, 128, 0.4)',
                            zIndex: 10
                        }}
                    >
                        YES! 💖
                    </motion.button>

                    <motion.button
                        onClick={handleNoClick}
                        style={{
                            background: '#ef4444',
                            color: 'white',
                            border: 'none',
                            padding: '15px 40px',
                            fontSize: '1.5rem',
                            borderRadius: '50px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)',
                            ...noStyle
                        }}
                    >
                        {getNoText()}
                    </motion.button>
                </div>
            </motion.div>

            {noCount > 2 && (
                <p style={{ position: 'absolute', bottom: '20px', color: '#aaa', fontStyle: 'italic' }}>
                    (There is only one correct answer... just saying 😉)
                </p>
            )}
        </div>
    );
}
