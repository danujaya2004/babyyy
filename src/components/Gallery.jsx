import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../config';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';

export function Gallery({ onBack }) {
    const [selectedImgIndex, setSelectedImgIndex] = useState(null);

    const images = config.memories;

    const handleNext = (e) => {
        e.stopPropagation();
        setSelectedImgIndex((prev) => (prev + 1) % images.length);
    };

    const handlePrev = (e) => {
        e.stopPropagation();
        setSelectedImgIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div style={{ minHeight: '100vh', background: '#fff0f5', padding: '20px' }}>
            <button
                onClick={onBack}
                style={{
                    background: 'none',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '1.2rem',
                    color: '#888',
                    marginBottom: '20px'
                }}
            >
                <ArrowLeft size={20} /> Back to Map
            </button>

            <header style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '2.5rem', color: '#db2777', margin: 0 }}>Our Memories ✨</h2>
                <p style={{ color: '#888' }}>Every moment with you is precious.</p>
            </header>

            <div style={{ columns: '250px 3', gap: '20px' }}>
                {images.map((img, index) => (
                    <motion.div
                        key={img.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02, rotate: Math.random() * 2 - 1 }}
                        onClick={() => setSelectedImgIndex(index)}
                        style={{
                            breakInside: 'avoid',
                            marginBottom: '20px',
                            background: 'white',
                            padding: '10px',
                            borderRadius: '15px',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                            cursor: 'zoom-in'
                        }}
                    >
                        <img
                            src={img.src}
                            alt={img.caption}
                            style={{ width: '100%', borderRadius: '10px', display: 'block' }}
                        />
                        <div style={{ padding: '10px 5px 5px' }}>
                            <p style={{ margin: 0, fontWeight: 'bold', color: '#555' }}>{img.caption}</p>
                            <span style={{ fontSize: '0.8rem', color: '#aaa' }}>{img.date}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImgIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImgIndex(null)}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(0,0,0,0.9)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 2000
                        }}
                    >
                        <button
                            onClick={() => setSelectedImgIndex(null)}
                            style={{ position: 'absolute', top: '20px', right: '20px', background: 'transparent', border: 'none', color: 'white' }}
                        >
                            <X size={30} />
                        </button>

                        <button
                            onClick={handlePrev}
                            style={{ position: 'absolute', left: '20px', background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '50%', border: 'none', color: 'white' }}
                        >
                            <ChevronLeft size={30} />
                        </button>

                        <motion.div
                            key={selectedImgIndex}
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -100, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            style={{ maxWidth: '90%', maxHeight: '80vh', textAlign: 'center' }}
                        >
                            <img
                                src={images[selectedImgIndex].src}
                                alt={images[selectedImgIndex].caption}
                                style={{ maxWidth: '100%', maxHeight: '70vh', borderRadius: '10px', boxShadow: '0 0 50px rgba(0,0,0,0.5)' }}
                            />
                            <p style={{ color: 'white', marginTop: '20px', fontSize: '1.2rem' }}>
                                {images[selectedImgIndex].caption}
                                <span style={{ display: 'block', fontSize: '0.9rem', opacity: 0.8 }}>{images[selectedImgIndex].date}</span>
                            </p>
                        </motion.div>

                        <button
                            onClick={handleNext}
                            style={{ position: 'absolute', right: '20px', background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '50%', border: 'none', color: 'white' }}
                        >
                            <ChevronRight size={30} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
