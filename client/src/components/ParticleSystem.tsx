import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  delay: number;
  duration: number;
}

export function ParticleSystem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const colors = ['#8B5CF6', '#F59E0B', '#6B46C1', '#D97706'];

  useEffect(() => {
    const createParticle = (): Particle => ({
      id: Math.random(),
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 4
    });

    // Initialize particles
    particlesRef.current = Array.from({ length: 15 }, createParticle);

    // Add new particles periodically
    const interval = setInterval(() => {
      if (particlesRef.current.length < 20) {
        particlesRef.current.push(createParticle());
      }
      
      // Remove old particles
      particlesRef.current = particlesRef.current.filter((_, index) => index < 15);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      {particlesRef.current.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-0.5 h-0.5 rounded-full"
          style={{
            backgroundColor: particle.color,
            left: particle.x,
            top: particle.y,
          }}
          animate={{
            y: [0, -10, 0],
            opacity: [0.7, 1, 0.7],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
