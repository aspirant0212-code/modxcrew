'use client';

import * as React from "react";
import { motion } from "framer-motion";

interface ProTextTypeProps {
  text: string | string[];
  as?: React.ElementType;
  typingSpeed?: number;
  initialDelay?: number;
  pauseDuration?: number;
  deletingSpeed?: number;
  loop?: boolean;
  className?: string;
  showCursor?: boolean;
  hideCursorWhileTyping?: boolean;
  cursorMode?: "preset" | "custom";
  cursorCharacterPreset?: string;
  customCursorCharacter?: string;
  cursorClassName?: string;
  cursorBlinkDuration?: number;
  textColors?: string[];
  cursorColorMode?: "matchFirst" | "custom";
  cursorCustomColor?: string;
  variableSpeed?: { min: number; max: number };
  startOnVisible?: boolean;
  reverseMode?: boolean;
  sizingMode?: "fixed" | "fluid";
  minFont?: number;
  maxFont?: number;
  fluidVw?: number;
  style?: React.CSSProperties;
  textAlign?: "left" | "center" | "right" | "justify";
  font?: any;
  clipOverflow?: boolean;
}

export default function ProTextType(props: ProTextTypeProps) {
  const {
    text,
    as: asTag = "p",
    typingSpeed = 50,
    initialDelay = 0,
    pauseDuration = 2000,
    deletingSpeed = 30,
    loop = true,
    className = "",
    showCursor = true,
    hideCursorWhileTyping = false,
    cursorMode = "preset",
    cursorCharacterPreset = "|",
    customCursorCharacter = "|",
    cursorClassName = "",
    cursorBlinkDuration = 0.5,
    textColors = ["#000000"],
    cursorColorMode = "matchFirst",
    cursorCustomColor = "",
    variableSpeed,
    startOnVisible = false,
    reverseMode = false,
    sizingMode = "fluid",
    minFont = 18,
    maxFont = 64,
    fluidVw = 6,
    style = {},
    textAlign = "left",
    font = {},
    clipOverflow = false,
    ...rest
  } = props;

  const textArray = React.useMemo(() => (Array.isArray(text) ? text : [text ?? ""]), [text]);

  const cursorChar = cursorMode === "custom" ? (customCursorCharacter?.length ? customCursorCharacter : "|") : cursorCharacterPreset;

  const [displayedText, setDisplayedText] = React.useState("");
  const [currentCharIndex, setCurrentCharIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [currentTextIndex, setCurrentTextIndex] = React.useState(0);
  const [isVisible, setIsVisible] = React.useState(!startOnVisible);

  const firstColor = textColors && textColors[0] || "#000000";
  const resolvedCursorColor = cursorColorMode === "custom" && cursorCustomColor ? cursorCustomColor : firstColor;
  const containerRef = React.useRef<HTMLElement>(null);
  const As = asTag as any;

  const getRandomSpeed = React.useCallback(() => {
    if (!variableSpeed) return typingSpeed;
    const { min, max } = variableSpeed;
    const lo = Math.max(0, Number(min) || 0);
    const hi = Math.max(lo, Number(max) || lo);
    return Math.random() * (hi - lo) + lo;
  }, [variableSpeed, typingSpeed]);

  const getCurrentTextColor = React.useCallback(() => {
    if (!textColors || textColors.length === 0) return "#000000";
    return textColors[currentTextIndex % textColors.length];
  }, [textColors, currentTextIndex]);

  React.useEffect(() => {
    if (!startOnVisible || !containerRef.current) return;
    const el = containerRef.current;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [startOnVisible]);

  React.useEffect(() => {
    if (!isVisible) return;
    let timeout: NodeJS.Timeout;
    const currentText = textArray[currentTextIndex] ?? "";
    const processed = reverseMode ? currentText.split("").reverse().join("") : currentText;

    const run = () => {
      if (isDeleting) {
        if (displayedText.length === 0) {
          setIsDeleting(false);
          if (currentTextIndex === textArray.length - 1 && !loop) return;
          setCurrentTextIndex((i) => (i + 1) % textArray.length);
          setCurrentCharIndex(0);
          timeout = setTimeout(() => { }, 0);
        } else {
          timeout = setTimeout(() => {
            setDisplayedText((prev) => prev.slice(0, -1));
          }, deletingSpeed);
        }
      } else {
        if (currentCharIndex < processed.length) {
          timeout = setTimeout(() => {
            setDisplayedText((prev) => prev + processed[currentCharIndex]);
            setCurrentCharIndex((i) => i + 1);
          }, variableSpeed ? getRandomSpeed() : typingSpeed);
        } else {
          if (textArray.length > 1 && (loop || currentTextIndex < textArray.length - 1)) {
            timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
          }
        }
      }
    };

    if (currentCharIndex === 0 && !isDeleting && displayedText === "") {
      timeout = setTimeout(run, initialDelay);
    } else {
      run();
    }
    return () => timeout && clearTimeout(timeout);
  }, [isVisible, textArray, currentTextIndex, loop, currentCharIndex, displayedText, isDeleting, typingSpeed, deletingSpeed, pauseDuration, initialDelay, reverseMode, variableSpeed, getRandomSpeed]);

  const fluidStyle = sizingMode === "fluid" ? { fontSize: `clamp(${minFont}px, ${fluidVw}vw, ${maxFont}px)` } : {};
  const baseStyle: React.CSSProperties = {
    display: "block",
    width: "100%",
    height: "100%",
    whiteSpace: "pre-wrap",
    overflow: clipOverflow ? "hidden" : "visible",
    textAlign: textAlign,
    ...style,
  };

  const shouldHideCursor = hideCursorWhileTyping && (currentCharIndex < (textArray[currentTextIndex] ?? "").length || isDeleting);

  return (
    <As ref={containerRef} className={`text-type ${className}`} style={baseStyle} {...rest}>
      <span className="text-type__content" style={{ all: "unset", display: "inline", color: getCurrentTextColor(), ...font, ...fluidStyle }}>
        {displayedText}
      </span>
      {showCursor && !shouldHideCursor && (
        <motion.span
          className={`text-type__cursor ${cursorClassName}`}
          style={{ marginLeft: "0.25rem", display: "inline-block", color: resolvedCursorColor, ...font, ...fluidStyle }}
          animate={{ opacity: [1, 0] }}
          transition={{ duration: cursorBlinkDuration, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          {cursorChar}
        </motion.span>
      )}
    </As>
  );
}
