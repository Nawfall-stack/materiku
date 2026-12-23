import { useEffect, useRef } from "react";
import Reveal from "reveal.js";

export default function RevealDeck({ slides }) {
  const deckRef = useRef(null);
  const instanceRef = useRef(null);

  useEffect(() => {
    const deck = new Reveal(deckRef.current, {
      hash: false,
      progress: true,
      slideNumber: true,
      controls: true,
      transition: "fade",
      center: false,
      rtl: true,
      keyboard: true,
    });

    instanceRef.current = deck;

    deck.initialize();

    return () => {
      deck.destroy();
      document.documentElement.classList.remove("reveal-full-page");
      document.body.classList.remove("reveal-viewport");
      instanceRef.current = null;
    };
  }, []);

  return (
    <div className="h-screen bg-slate-50">
      <div className="reveal" ref={deckRef}>
        <div className="slides">
          {slides.map((slide, index) => (
            <section key={index}>
              <div className="flex h-full flex-col justify-center text-right">
                <span className="mb-4 text-sm font-bold text-blue-600">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")}
                </span>

                <h2>{slide.title}</h2>

                <p className="mb-8 text-slate-400">{slide.subtitle}</p>

                <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                  {slide.content}
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
