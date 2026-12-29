"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type HTMLMotionProps,
} from "motion/react";
import { cn } from "@/libs/cn";

export type MotionDirection = "up" | "down" | "left" | "right" | "none";

const DEFAULT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function getDirectionOffset(direction: MotionDirection, distance: number) {
  switch (direction) {
    case "up":
      return { y: distance, x: 0 };
    case "down":
      return { y: -distance, x: 0 };
    case "left":
      return { x: distance, y: 0 };
    case "right":
      return { x: -distance, y: 0 };
    case "none":
    default:
      return { x: 0, y: 0 };
  }
}

export interface MotionOpenProps extends HTMLMotionProps<"div"> {
  direction?: MotionDirection;
  distance?: number;
  delay?: number;
  duration?: number;
}

export const MotionOpen = React.forwardRef<HTMLDivElement, MotionOpenProps>(
  (
    {
      className,
      direction = "up",
      distance = 20,
      delay = 0,
      duration = 0.5,
      children,
      ...props
    },
    ref
  ) => {
    const offset = getDirectionOffset(direction, distance);

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, ...offset }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration, delay, ease: DEFAULT_EASE }}
        className={cn(className)}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
MotionOpen.displayName = "MotionOpen";

export interface MotionPresenceProps extends HTMLMotionProps<"div"> {
  isOpen: boolean;
  direction?: MotionDirection;
  distance?: number;
  duration?: number;
}

export const MotionPresence = React.forwardRef<
  HTMLDivElement,
  MotionPresenceProps
>(
  (
    {
      isOpen,
      className,
      direction = "up",
      distance = 12,
      duration = 0.25,
      children,
      ...props
    },
    ref
  ) => {
    const offset = getDirectionOffset(direction, distance);

    return (
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={ref}
            initial={{ opacity: 0, ...offset }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, ...offset }}
            transition={{ duration, ease: DEFAULT_EASE }}
            className={cn(className)}
            {...props}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
);
MotionPresence.displayName = "MotionPresence";

export interface MotionInViewProps extends HTMLMotionProps<"div"> {
  direction?: MotionDirection;
  distance?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: number | "some" | "all";
}

export const MotionInView = React.forwardRef<HTMLDivElement, MotionInViewProps>(
  (
    {
      className,
      direction = "up",
      distance = 24,
      delay = 0,
      duration = 0.55,
      once = true,
      amount = 0.2,
      children,
      ...props
    },
    ref
  ) => {
    const offset = getDirectionOffset(direction, distance);

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, ...offset }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once, amount }}
        transition={{ duration, delay, ease: DEFAULT_EASE }}
        className={cn(className)}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
MotionInView.displayName = "MotionInView";

export interface MotionScrollProps extends HTMLMotionProps<"div"> {
  offsetY?: number;
  fade?: boolean;
}

export const MotionScroll = React.forwardRef<HTMLDivElement, MotionScrollProps>(
  ({ className, offsetY = 30, fade = false, style, children, ...props }, ref) => {
    const targetRef = React.useRef<HTMLDivElement>(null);

    React.useImperativeHandle(ref, () => targetRef.current as HTMLDivElement);

    const { scrollYProgress } = useScroll({
      target: targetRef,
      offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [-offsetY, offsetY]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.4, 1, 1, 0.4]);

    return (
      <motion.div
        ref={targetRef}
        style={{
          y,
          ...(fade ? { opacity } : {}),
          ...style,
        }}
        className={cn(className)}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
MotionScroll.displayName = "MotionScroll";

export interface MotionPressProps extends HTMLMotionProps<"div"> {
  scaleHover?: number;
  scaleTap?: number;
}

export const MotionPress = React.forwardRef<HTMLDivElement, MotionPressProps>(
  (
    {
      className,
      scaleHover = 1.02,
      scaleTap = 0.97,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        whileHover={{ scale: scaleHover }}
        whileTap={{ scale: scaleTap }}
        transition={{ duration: 0.2, ease: DEFAULT_EASE }}
        className={cn(className)}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
MotionPress.displayName = "MotionPress";

export interface MotionStaggerProps extends HTMLMotionProps<"div"> {
  staggerDelay?: number;
  once?: boolean;
  amount?: number | "some" | "all";
}

export const MotionStagger = React.forwardRef<
  HTMLDivElement,
  MotionStaggerProps
>(
  (
    {
      className,
      staggerDelay = 0.08,
      once = true,
      amount = 0.15,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: staggerDelay,
            },
          },
        }}
        className={cn(className)}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
MotionStagger.displayName = "MotionStagger";

export interface MotionStaggerItemProps extends HTMLMotionProps<"div"> {
  direction?: MotionDirection;
  distance?: number;
  duration?: number;
}

export const MotionStaggerItem = React.forwardRef<
  HTMLDivElement,
  MotionStaggerItemProps
>(
  (
    {
      className,
      direction = "up",
      distance = 20,
      duration = 0.45,
      children,
      ...props
    },
    ref
  ) => {
    const offset = getDirectionOffset(direction, distance);

    return (
      <motion.div
        ref={ref}
        variants={{
          hidden: { opacity: 0, ...offset },
          visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: { duration, ease: DEFAULT_EASE },
          },
        }}
        className={cn(className)}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
MotionStaggerItem.displayName = "MotionStaggerItem";
