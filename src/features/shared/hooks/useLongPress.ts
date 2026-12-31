import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";

type Point = {
    x: number;
    y: number;
}

const LONG_PRESS_MS = 400;
const MOVE_TOLERANCE_PX = 10;

export function useLongPress(onLongPress: () => void) {
    const timer = useRef<number | undefined>(undefined);
    const origin = useRef<Point>({ x: 0, y: 0 });
    const fired = useRef(false);
    const [isTouch, setIsTouch] = useState(false);

    const cancel = () => window.clearTimeout(timer.current);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    const onPointerDown = (event: PointerEvent) => {
        cancel();
        fired.current = false;
        setIsTouch(event.pointerType !== 'mouse');

        if (!event.isPrimary || event.button !== 0) return;

        origin.current = { x: event.clientX, y: event.clientY };
        timer.current = window.setTimeout(() => {
            fired.current = true;
            onLongPress();
        }, LONG_PRESS_MS);
    };

    const onPointerMove = (event: PointerEvent) => {
        const distance = Math.hypot(event.clientX - origin.current.x, event.clientY - origin.current.y);
        if (distance > MOVE_TOLERANCE_PX) cancel();
    };

    const onClickCapture = (event: MouseEvent) => {
        if (!fired.current) return;
        fired.current = false;
        event.preventDefault();
        event.stopPropagation();
    };

    const onContextMenu = (event: MouseEvent) => {
        if (isTouch) event.preventDefault();
    };

    return {
        isTouch,
        longPressHandlers: {
            onPointerDown,
            onPointerMove,
            onPointerUp: cancel,
            onPointerCancel: cancel,
            onPointerLeave: cancel,
            onClickCapture,
            onContextMenu,
        },
    };
}
