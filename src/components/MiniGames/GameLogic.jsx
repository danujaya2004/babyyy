import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Cloud, Music, Flower2, Search } from 'lucide-react';

// --- Game 1: Forest (Hidden Heart) ---
export function ForestGame({ onWin }) {
    // Random position for the heart
    const [pos, setPos] = useState({ top: '50%', left: '50%' });

    useEffect(() => {
        setPos({
            top: Math.random() * 80 + 10 + '%',
            left: Math.random() * 80 + 10 + '%'
        });
    }, []);

    return (
        <div style={{ height: '300px', background: '#ecfccb', position: 'relative', borderRadius: '10px', overflow: 'hidden', cursor: 'pointer' }}>
            <p style={{ textAlign: 'center', padding: '10px', color: '#3f6212' }}>Where is the hidden heart?</p>
            {/* Decoys */}
            {[...Array(5)].map((_, i) => (
                <div key={i} style={{ position: 'absolute', top: Math.random() * 80 + '%', left: Math.random() * 80 + '%', opacity: 0.5 }}>
                    <Trees color="#84cc16" size={Math.random() * 20 + 20} />
                </div>
            ))}

            {/* The Target */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.2 }}
                onClick={onWin}
                style={{
                    position: 'absolute',
                    top: pos.top,
                    left: pos.left,
                    background: 'transparent',
                    border: 'none',
                    padding: '10px'
                }}
            >
                <Heart fill="#ef4444" color="#ef4444" size={24} />
            </motion.button>
        </div>
    );
}
// Helper for decoys
const Trees = ({ size, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 10v.2A3 3 0 0 1 8.9 16v0H5v0h0a3 3 0 0 1-1-5.8V10a3 3 0 0 1 5.3-2.1l.4.5.4-.5A3 3 0 0 1 15 10z" /><path d="M7 16v6" /><path d="M13 16v6" /><path d="M17 10v.2A3 3 0 0 1 15.9 16v0H12v0h0a3 3 0 0 1-1-5.8V10a3 3 0 0 1 5.3-2.1l.4.5.4-.5A3 3 0 0 1 22 10z" /></svg>
);


// --- Game 2: Sky (Memory Match) ---
export function SkyGame({ onWin }) {
    const [cards, setCards] = useState([
        { id: 1, val: '☁️', isFlipped: false, isMatched: false },
        { id: 2, val: '☀️', isFlipped: false, isMatched: false },
        { id: 3, val: '🌙', isFlipped: false, isMatched: false },
        { id: 4, val: '☁️', isFlipped: false, isMatched: false },
        { id: 5, val: '☀️', isFlipped: false, isMatched: false },
        { id: 6, val: '🌙', isFlipped: false, isMatched: false },
    ].sort(() => Math.random() - 0.5));

    const [flipped, setFlipped] = useState([]);

    useEffect(() => {
        if (flipped.length === 2) {
            const [first, second] = flipped;
            if (cards.find(c => c.id === first).val === cards.find(c => c.id === second).val) {
                setCards(prev => prev.map(c => (c.id === first || c.id === second) ? { ...c, isMatched: true } : c));
                setFlipped([]);
            } else {
                setTimeout(() => {
                    setCards(prev => prev.map(c => (c.id === first || c.id === second) ? { ...c, isFlipped: false } : c));
                    setFlipped([]);
                }, 1000);
            }
        }
    }, [flipped]);

    useEffect(() => {
        if (cards.every(c => c.isMatched)) {
            setTimeout(onWin, 500);
        }
    }, [cards, onWin]);

    const handleFlip = (id) => {
        if (flipped.length < 2 && !cards.find(c => c.id === id).isFlipped && !cards.find(c => c.id === id).isMatched) {
            setCards(prev => prev.map(c => c.id === id ? { ...c, isFlipped: true } : c));
            setFlipped(prev => [...prev, id]);
        }
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', padding: '20px' }}>
            {cards.map(card => (
                <motion.div
                    key={card.id}
                    animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
                    onClick={() => handleFlip(card.id)}
                    style={{
                        height: '80px',
                        background: card.isFlipped || card.isMatched ? 'white' : '#bae6fd',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem',
                        cursor: 'pointer',
                        border: '2px solid #e0f2fe'
                    }}
                >
                    {(card.isFlipped || card.isMatched) ? <div style={{ transform: 'rotateY(180deg)' }}>{card.val}</div> : <Cloud color="white" />}
                </motion.div>
            ))}
        </div>
    );
}

// --- Game 3: Ocean (Pop Bubbles) ---
export function OceanGame({ onWin }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (count >= 5) onWin();
    }, [count, onWin]);

    return (
        <div style={{ height: '300px', background: '#e0f2fe', position: 'relative', overflow: 'hidden', borderRadius: '10px' }}>
            <p style={{ textAlign: 'center', color: '#0369a1', paddingTop: '10px' }}>Pop 5 Bubbles! ({count}/5)</p>
            {[...Array(8)].map((_, i) => (
                <Bubble key={i} onPop={() => setCount(c => c + 1)} />
            ))}
        </div>
    );
}

function Bubble({ onPop }) {
    const [popped, setPopped] = useState(false);
    return (
        !popped && <motion.div
            initial={{ y: 300, x: Math.random() * 250 }}
            animate={{ y: -50 }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, ease: 'linear' }}
            onClick={() => { setPopped(true); onPop(); }}
            style={{
                position: 'absolute',
                width: '40px',
                height: '40px',
                background: 'rgba(255,255,255,0.6)',
                borderRadius: '50%',
                border: '2px solid white',
                cursor: 'pointer'
            }}
        />
    )
}

// --- Game 4: Garden (Bloom Flowers) ---
export function GardenGame({ onWin }) {
    const [bloomed, setBloomed] = useState([false, false, false]);

    useEffect(() => {
        if (bloomed.every(b => b)) setTimeout(onWin, 500);
    }, [bloomed, onWin]);

    return (
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', height: '300px', background: '#fdf4ff', borderRadius: '10px' }}>
            {bloomed.map((isBloomed, i) => (
                <div key={i} onClick={() => {
                    const newB = [...bloomed];
                    newB[i] = true;
                    setBloomed(newB);
                }}>
                    <motion.div animate={{ scale: isBloomed ? 1.2 : 0.8, rotate: isBloomed ? 360 : 0 }}>
                        <Flower2
                            size={60}
                            color={isBloomed ? "#f472b6" : "#94a3b8"}
                            fill={isBloomed ? "#fbcfe8" : "none"}
                            style={{ cursor: 'pointer' }}
                        />
                    </motion.div>
                </div>
            ))}
            <p style={{ position: 'absolute', bottom: '10', width: '100%', textAlign: 'center', color: '#a21caf' }}>Tap flowers to bloom them!</p>
        </div>
    );
}

// --- Game 5: Cave (Riddle/Choice) ---
export function CaveGame({ onWin }) {
    return (
        <div style={{ padding: '40px', textAlign: 'center', background: '#f5f3ff', borderRadius: '10px', height: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: '#5b21b6' }}>You see two glowing paths. Which one leads to love?</p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                <button
                    onClick={onWin}
                    style={{ padding: '15px 30px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer' }}
                >
                    Left Path
                </button>
                <button
                    onClick={onWin}
                    style={{ padding: '15px 30px', background: '#8b5cf6', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer' }}
                >
                    Right Path
                </button>
            </div>
        </div>
    );
}
