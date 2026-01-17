"use client";

import { useEffect, useState, useRef } from "react";
import { KONAMI_CODE } from "@/lib/constants";
import gsap from "gsap";

export default function EasterEggs() {
  const [konamiIndex, setKonamiIndex] = useState(0);
  const [showKonamiModal, setShowKonamiModal] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showSecretMessage, setShowSecretMessage] = useState(false);
  const clickCount = useRef(0);
  const clickTimer = useRef<NodeJS.Timeout | undefined>(undefined);
  const secretClickZone = useRef<HTMLDivElement>(null);

  useEffect(() => {
    console.log(
      "%c🚀 Welcome to my portfolio!",
      "font-size: 24px; font-weight: bold; color: #a855f7;"
    );
    console.log(
      "%c💡 Try the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A",
      "font-size: 16px; color: #ec4899;"
    );
    console.log(
      "%c🎮 Or press Shift + D for a surprise!",
      "font-size: 16px; color: #f59e0b;"
    );
    console.log(
      "%c🎯 Click the top-right corner 5 times quickly!",
      "font-size: 16px; color: #60a5fa;"
    );
    console.log(
      "%c⌨️ Press Ctrl/Cmd + K for shortcuts",
      "font-size: 16px; color: #10b981;"
    );

    const handleKonamiCode = (e: KeyboardEvent) => {
      if (e.key === KONAMI_CODE[konamiIndex]) {
        const newIndex = konamiIndex + 1;
        setKonamiIndex(newIndex);

        if (newIndex === KONAMI_CODE.length) {
          activateKonamiCode();
          setKonamiIndex(0);
        }
      } else {
        setKonamiIndex(0);
      }
    };

    const handleKeyboardShortcuts = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key.toLowerCase() === "d") {
        toggleDeveloperMode();
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        showShortcutsModal();
      }

      if (e.key === "t" && e.shiftKey) {
        toggleTheme();
      }
    };

    window.addEventListener("keydown", handleKonamiCode);
    window.addEventListener("keydown", handleKeyboardShortcuts);

    return () => {
      window.removeEventListener("keydown", handleKonamiCode);
      window.removeEventListener("keydown", handleKeyboardShortcuts);
    };
  }, [konamiIndex]);

  const activateKonamiCode = () => {
    setShowKonamiModal(true);
    
    gsap.to("body", {
      duration: 0.5,
      backgroundColor: "#ff00ff",
      yoyo: true,
      repeat: 3,
      onComplete: () => {
        gsap.to("body", { backgroundColor: "#000000", duration: 0.5 });
      },
    });

    const allElements = document.querySelectorAll("h1, h2, h3, button");
    gsap.to(allElements, {
      rotation: 360,
      duration: 1,
      ease: "elastic.out(1, 0.3)",
    });

    setTimeout(() => {
      setShowKonamiModal(false);
    }, 5000);
  };

  const toggleDeveloperMode = () => {
    const body = document.body;
    body.classList.toggle("developer-mode");
    
    if (body.classList.contains("developer-mode")) {
      const debugInfo = document.createElement("div");
      debugInfo.id = "debug-info";
      debugInfo.className = "fixed top-20 right-4 bg-black/90 text-green-400 p-4 rounded-lg font-mono text-xs z-50 border border-green-500";
      debugInfo.innerHTML = `
        <div><strong>🛠️ Developer Mode Active</strong></div>
        <div>Screen: ${window.innerWidth}x${window.innerHeight}</div>
        <div>Scroll: ${Math.round(window.scrollY)}px</div>
        <div>FPS: 60</div>
        <div>Build: Production</div>
      `;
      body.appendChild(debugInfo);

      const updateDebug = () => {
        const debug = document.getElementById("debug-info");
        if (debug) {
          debug.innerHTML = `
            <div><strong>🛠️ Developer Mode Active</strong></div>
            <div>Screen: ${window.innerWidth}x${window.innerHeight}</div>
            <div>Scroll: ${Math.round(window.scrollY)}px</div>
            <div>FPS: 60</div>
            <div>Build: Production</div>
          `;
        }
      };

      window.addEventListener("scroll", updateDebug);
      window.addEventListener("resize", updateDebug);
    } else {
      const debugInfo = document.getElementById("debug-info");
      if (debugInfo) {
        debugInfo.remove();
      }
    }
  };

  const showShortcutsModal = () => {
    alert(`⌨️ Keyboard Shortcuts:
    
↑↑↓↓←→←→BA - Konami Code surprise
Shift + D - Toggle Developer Mode
Shift + T - Toggle Theme
Ctrl/Cmd + K - Show this help
    
🎮 Try clicking the top-right corner 5 times!`);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    gsap.to("body", {
      backgroundColor: isDarkMode ? "#ffffff" : "#000000",
      color: isDarkMode ? "#000000" : "#ffffff",
      duration: 0.5,
    });
  };

  const handleSecretClick = () => {
    clickCount.current += 1;

    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
    }

    clickTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, 1000);

    if (clickCount.current === 5) {
      setShowSecretMessage(true);
      
      const confetti = createConfetti();
      document.body.appendChild(confetti);
      
      setTimeout(() => {
        confetti.remove();
        setShowSecretMessage(false);
      }, 3000);
      
      clickCount.current = 0;
    }
  };

  const createConfetti = () => {
    const container = document.createElement("div");
    container.className = "fixed inset-0 pointer-events-none z-50";
    
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement("div");
      confetti.className = "absolute w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full";
      confetti.style.left = Math.random() * 100 + "%";
      confetti.style.top = "-10px";
      
      gsap.to(confetti, {
        y: window.innerHeight + 100,
        x: (Math.random() - 0.5) * 500,
        rotation: Math.random() * 360,
        duration: 2 + Math.random() * 2,
        ease: "power1.out",
      });
      
      container.appendChild(confetti);
    }
    
    return container;
  };

  return (
    <>
      <div
        ref={secretClickZone}
        onClick={handleSecretClick}
        className="fixed top-4 right-4 w-16 h-16 z-40 cursor-pointer"
        aria-hidden="true"
      />

      {showKonamiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-8 rounded-2xl text-white text-center max-w-md animate-bounce">
            <h2 className="text-4xl font-bold mb-4">🎉 Konami Code Activated!</h2>
            <p className="text-xl">You found the secret! You&apos;re a true gamer! 🎮</p>
          </div>
        </div>
      )}

      {showSecretMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm pointer-events-none">
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 rounded-2xl text-white text-center max-w-md">
            <h2 className="text-3xl font-bold mb-4">🎯 You Found It!</h2>
            <p className="text-lg">
              Great job! You discovered the secret click zone! 🎊
            </p>
          </div>
        </div>
      )}
    </>
  );
}
