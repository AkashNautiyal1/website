import React, { Component, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';
import { useThree } from '@react-three/fiber';

function reportGradientError(error) {
    console.error('The animated background is unavailable.', error);
    document.getElementById('gradient-status').textContent = 'Static background active';
}

class GradientBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch(error) {
        reportGradientError(error);
    }

    render() {
        return this.state.failed ? null : this.props.children;
    }
}

function RenderPolicy({ animate }) {
    const setFrameloop = useThree((state) => state.setFrameloop);
    const invalidate = useThree((state) => state.invalidate);

    useEffect(() => {
        setFrameloop(animate ? 'always' : 'demand');
        invalidate();
    }, [animate, setFrameloop, invalidate]);

    return null;
}

function Background() {
    const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
    const [paused, setPaused] = useState(false);
    const [visible, setVisible] = useState(!document.hidden);
    const [inView, setInView] = useState(true);

    useEffect(() => {
        const media = matchMedia('(prefers-reduced-motion: reduce)');
        const onMotionChange = () => setReducedMotion(media.matches);
        const onVisibilityChange = () => setVisible(!document.hidden);
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
        observer.observe(document.getElementById('about'));
        media.addEventListener('change', onMotionChange);
        document.addEventListener('visibilitychange', onVisibilityChange);
        return () => {
            observer.disconnect();
            media.removeEventListener('change', onMotionChange);
            document.removeEventListener('visibilitychange', onVisibilityChange);
        };
    }, []);

    const animate = !paused && !reducedMotion && visible && inView;

    return (
        <>
            <ShaderGradientCanvas
                style={{ position: 'absolute', inset: 0 }}
                pixelDensity={1}
                fov={45}
                pointerEvents="none"
                lazyLoad={false}
            >
                <RenderPolicy animate={animate} />
                <ShaderGradient
                    control="props"
                    animate={animate ? 'on' : 'off'}
                    brightness={1.2}
                    cAzimuthAngle={180}
                    cDistance={3.6}
                    cPolarAngle={90}
                    cameraZoom={1}
                    color1="#000000"
                    color2="#0d0000"
                    color3="#000063"
                    envPreset="city"
                    grain="off"
                    lightType="3d"
                    positionX={-1.4}
                    positionY={0}
                    positionZ={0}
                    range="disabled"
                    rangeEnd={40}
                    rangeStart={0}
                    reflection={0.1}
                    rotationX={0}
                    rotationY={10}
                    rotationZ={50}
                    shader="defaults"
                    type="plane"
                    uAmplitude={1}
                    uDensity={1.3}
                    uFrequency={5.5}
                    uSpeed={0.2}
                    uStrength={4}
                    uTime={0}
                    wireframe={false}
                    toggleAxis={false}
                    enableTransition={false}
                />
            </ShaderGradientCanvas>
            {createPortal(
                <button
                    className="motion-toggle"
                    type="button"
                    aria-pressed={paused || reducedMotion}
                    disabled={reducedMotion}
                    onClick={() => setPaused(!paused)}
                >
                    {reducedMotion ? 'Reduced motion enabled' : paused ? 'Resume background' : 'Pause background'}
                </button>,
                document.getElementById('motion-control'),
            )}
        </>
    );
}

const container = document.getElementById('gradient-root');
const root = createRoot(container);

container.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    reportGradientError(new Error('WebGL context lost.'));
    root.unmount();
}, true);

root.render(<GradientBoundary><Background /></GradientBoundary>);
