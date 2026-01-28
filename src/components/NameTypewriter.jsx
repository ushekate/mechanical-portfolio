'use client';

import { useEffect, useRef } from "react";
import Typed from "typed.js";

export default function NameTypewriter() {
  const el = useRef(null);
  const typed = useRef(null);

  useEffect(() => {
    const options = {
      strings: ["Avinash Patil"],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
      showCursor: false,
      cursorChar: " ",
    };

    typed.current = new Typed(el.current, options);

    return () => {
      typed.current.destroy();
    };
  }, []);

  return (
    <span
      ref={el}
      className="text-blue-600 mx-4 inline-block"
    />
  );
}
