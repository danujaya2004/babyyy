import { useState, useEffect, useRef } from 'react';
import { Landing } from './components/Landing';
import { Hub } from './components/Hub';
import { Gallery } from './components/Gallery';
import { ValentineReveal } from './components/ValentineReveal';
import { config } from './config';
import { Music, Volume2, VolumeX } from 'lucide-react';

function App() {
    const [started, setStarted] = useState(false);
    const [view, setView] = useState('landing'); // landing, hub, gallery, reveal
    const [crystals, setCrystals] = useState(() => {
        const saved = localStorage.getItem('crystals');
        return saved ? JSON.parse(saved) : [];
    });
    const [audioEnabled, setAudioEnabled] = useState(false);

    useEffect(() => {
        localStorage.setItem('crystals', JSON.stringify(crystals));
    }, [crystals]);

    const addCrystal = (id) => {
        if (!crystals.includes(id)) {
            const newCrystals = [...crystals, id];
            setCrystals(newCrystals);
        }
    };

    const resetProgress = () => {
        setCrystals([]);
        localStorage.setItem('crystals', JSON.stringify([]));
        window.location.reload();
    };

    const audioRef = useRef(null);

    const startDocs = () => {
        setView('hub');
        if (audioRef.current) {
            audioRef.current.play().catch(e => console.log("Audio play failed", e));
            setAudioEnabled(true);
        }
    };

    const toggleAudio = () => {
        if (audioRef.current) {
            if (audioEnabled) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(e => console.log("Audio play failed", e));
            }
            setAudioEnabled(!audioEnabled);
        }
    };

    const renderView = () => {
        switch (view) {
            case 'landing':
                return <Landing onStart={startDocs} />;
            case 'hub':
                return (
                    <Hub
                        crystals={crystals}
                        onOpenGallery={() => setView('gallery')}
                        onOpenReveal={() => setView('reveal')}
                        onCollectCrystal={addCrystal}
                    />
                );
            case 'gallery':
                return <Gallery onBack={() => setView('hub')} />;
            case 'reveal':
                return <ValentineReveal onBack={() => setView('hub')} />;
            default:
                return <Hub crystals={crystals} />;
        }
    };

    return (
        <div className="app-container">
            {/* Background Audio */}
            <video
                ref={audioRef}
                src="/assets/bg-music.mp4"
                loop
                playsInline
                style={{ display: 'none' }}
            />

            {/* Background Music Toggle (Floating) */}
            <button
                onClick={toggleAudio}
                style={{
                    position: 'fixed',
                    top: '20px',
                    right: '20px',
                    zIndex: 1000,
                    background: 'rgba(255,255,255,0.8)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}
                title="Toggle Music"
            >
                {audioEnabled ? <Volume2 size={20} color="#ff9aa2" /> : <VolumeX size={20} color="#999" />}
            </button>

            {/* Reset Button (For Debugging/Testing - maybe hidden in production or small) */}
            <div style={{ position: 'fixed', bottom: '10px', right: '10px', zIndex: 9999, opacity: 0.3, fontSize: '10px' }}>
                <button onClick={resetProgress}>Reset All</button>
            </div>

            {renderView()}
        </div>
    );
}

export default App;
