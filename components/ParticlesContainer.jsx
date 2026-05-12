import { useCallback, useEffect, useMemo, useState } from "react";
import { Particles } from "react-tsparticles";
import { loadFull } from "tsparticles";

const ParticlesContainer = () => {
  const [isLight, setIsLight] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mqLight = window.matchMedia("(max-width: 1023px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      setIsLight(mqLight.matches);
      setReduceMotion(mqMotion.matches);
    };

    apply();
    mqLight.addEventListener("change", apply);
    mqMotion.addEventListener("change", apply);
    return () => {
      mqLight.removeEventListener("change", apply);
      mqMotion.removeEventListener("change", apply);
    };
  }, []);

  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const particlesLoaded = useCallback(async () => {}, []);

  const options = useMemo(() => {
    if (reduceMotion) {
      return { fullScreen: { enable: false }, particles: { number: { value: 0 } } };
    }

    const count = isLight ? 26 : 64;
    const fpsLimit = isLight ? 48 : 75;

    return {
      fullScreen: { enable: false },
      background: { color: { value: "" } },
      fpsLimit,
      interactivity: {
        events: {
          onClick: { enable: false, mode: "push" },
          onHover: { enable: !isLight, mode: "repulse" },
          resize: true,
        },
        modes: {
          push: { quantity: 36 },
          repulse: { distance: isLight ? 110 : 170, duration: 0.3 },
        },
      },
      particles: {
        color: { value: "#e68e2e" },
        links: {
          color: "#f5d393",
          distance: isLight ? 95 : 130,
          enable: true,
          opacity: isLight ? 0.32 : 0.42,
          width: 1,
        },
        collisions: { enable: !isLight },
        move: {
          direction: "none",
          enable: true,
          outMode: { default: "bounce" },
          random: false,
          speed: isLight ? 0.55 : 0.85,
          straight: false,
        },
        number: {
          density: { enable: true, area: isLight ? 1150 : 880 },
          value: count,
        },
        opacity: { value: 0.45 },
        shape: { type: "circle" },
        size: { value: { min: 1, max: isLight ? 4 : 5 } },
      },
      detectRetina: !isLight,
    };
  }, [isLight, reduceMotion]);

  if (reduceMotion) {
    return null;
  }

  return (
    <Particles
      className="absolute h-full w-full translate-z-0 will-change-transform"
      id="tsparticles"
      init={particlesInit}
      loaded={particlesLoaded}
      options={options}
    />
  );
};

export default ParticlesContainer;
