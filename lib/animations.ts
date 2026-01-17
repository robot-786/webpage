import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const fadeInUp = (element: string | Element, delay = 0) => {
  return gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 60,
    },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      delay,
      ease: "power3.out",
    }
  );
};

export const fadeInScale = (element: string | Element, delay = 0) => {
  return gsap.fromTo(
    element,
    {
      opacity: 0,
      scale: 0.8,
    },
    {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      delay,
      ease: "back.out(1.7)",
    }
  );
};

export const staggerFadeIn = (elements: string | Element[], delay = 0) => {
  return gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: 30,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      delay,
      ease: "power2.out",
    }
  );
};

export const parallaxEffect = (element: string | Element, speed = 0.5) => {
  return gsap.to(element, {
    y: () => window.innerHeight * speed,
    ease: "none",
    scrollTrigger: {
      trigger: element,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
};

export const scaleOnScroll = (element: string | Element) => {
  return gsap.fromTo(
    element,
    {
      scale: 0.8,
      opacity: 0,
    },
    {
      scale: 1,
      opacity: 1,
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        end: "top 50%",
        scrub: 1,
      },
    }
  );
};

export const textReveal = (element: string | Element) => {
  return gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 100,
      rotateX: -90,
    },
    {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration: 1.2,
      ease: "power4.out",
    }
  );
};

export const glitchEffect = (element: string | Element) => {
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 3 });
  
  tl.to(element, {
    x: -2,
    duration: 0.05,
    ease: "power2.inOut",
  })
    .to(element, {
      x: 2,
      duration: 0.05,
      ease: "power2.inOut",
    })
    .to(element, {
      x: -2,
      duration: 0.05,
      ease: "power2.inOut",
    })
    .to(element, {
      x: 0,
      duration: 0.05,
      ease: "power2.inOut",
    });
  
  return tl;
};

export const morphingGradient = (element: string | Element) => {
  const tl = gsap.timeline({ repeat: -1, yoyo: true });
  
  tl.to(element, {
    backgroundPosition: "100% 50%",
    duration: 3,
    ease: "sine.inOut",
  });
  
  return tl;
};

export const rotateOnHover = (element: Element) => {
  const onEnter = () => {
    gsap.to(element, {
      rotation: 360,
      duration: 0.6,
      ease: "power2.out",
    });
  };
  
  const onLeave = () => {
    gsap.to(element, {
      rotation: 0,
      duration: 0.6,
      ease: "power2.out",
    });
  };
  
  return { onEnter, onLeave };
};

export const floatingAnimation = (element: string | Element) => {
  return gsap.to(element, {
    y: -20,
    duration: 2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });
};

export const magneticEffect = (
  element: Element,
  strength: number = 0.3
) => {
  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;
    
    gsap.to(element, {
      x: deltaX,
      y: deltaY,
      duration: 0.3,
      ease: "power2.out",
    });
  };
  
  const handleMouseLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.3)",
    });
  };
  
  return { handleMouseMove, handleMouseLeave };
};

export const typewriterEffect = (
  element: Element,
  text: string,
  speed: number = 0.05
) => {
  element.textContent = "";
  const chars = text.split("");
  
  const tl = gsap.timeline();
  
  chars.forEach((char, index) => {
    tl.to(element, {
      duration: speed,
      onStart: () => {
        element.textContent += char;
      },
    });
  });
  
  return tl;
};

export const pulseAnimation = (element: string | Element) => {
  return gsap.to(element, {
    scale: 1.05,
    duration: 1,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });
};

export const slideInFromSide = (
  element: string | Element,
  direction: "left" | "right" = "left"
) => {
  const startX = direction === "left" ? -100 : 100;
  
  return gsap.fromTo(
    element,
    {
      x: startX,
      opacity: 0,
    },
    {
      x: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );
};
