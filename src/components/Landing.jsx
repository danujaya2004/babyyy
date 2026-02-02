import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export function Landing({ onStart }) {
    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '20px',
            background: 'radial-gradient(circle, #fff0f5 0%, #ffe4e6 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Floating particles background effect */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ y: "110vh", x: Math.random() * 100 + "vw", opacity: 0 }}
                    animate={{
                        y: "-10vh",
                        opacity: [0, 0.8, 0],
                        rotate: 360
                    }}
                    transition={{
                        duration: Math.random() * 5 + 5,
                        repeat: Infinity,
                        delay: Math.random() * 5,
                        ease: "linear"
                    }}
                    style={{
                        position: 'absolute',
                        width: Math.random() * 20 + 10 + 'px',
                        height: Math.random() * 20 + 10 + 'px',
                        background: i % 2 === 0 ? '#ffb7b2' : '#c7ceea',
                        borderRadius: '50%',
                        filter: 'blur(2px)',
                        zIndex: 0
                    }}
                />
            ))}

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, type: "spring" }}
                style={{ zIndex: 1 }}
            >
                <span style={{ fontSize: '3rem', display: 'block', marginBottom: '10px' }}>✨</span>
                <h1 style={{
                    fontSize: '3.5rem',
                    color: '#ff9aa2',
                    textShadow: '2px 2px 0px white, 4px 4px 0px rgba(0,0,0,0.05)',
                    marginBottom: '20px',
                    fontWeight: 800
                }}>
                    The Love Adventure
                </h1>
                <p style={{
                    fontSize: '1.2rem',
                    color: '#888',
                    maxWidth: '400px',
                    margin: '0 auto 40px',
                    lineHeight: 1.6
                }}>
                    Welcome, Explorer. Your mission: Collect 5 Heart Crystals to unlock the Secret Portal.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onStart}
                    style={{
                        background: 'linear-gradient(45deg, #ff9aa2, #ffb7b2)',
                        border: 'none',
                        padding: '15px 40px',
                        borderRadius: '50px',
                        color: 'white',
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        boxShadow: '0 4px 15px rgba(255, 154, 162, 0.4)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}
                >
                    Start Adventure <Play size={24} fill="white" />
                </motion.button>
            </motion.div>
        </div>
    );
}
