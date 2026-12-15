import { useEffect, useRef, useState } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { get_color } from '@src/util';
import { POTENTIAL_COLORS } from '@src/config';

export interface ColorBarProps {
  min: number;
  max: number;
  unit: string;
}

const TICKS = 10;
const BAR_HEIGHT_RATIO = 0.75;
const BAR_WIDTH_PX = 20;
const MIN_BAR_HEIGHT_PX = 60;

export function ColorBar({ min, max, unit }: ColorBarProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [height_px, setBarHeightPx] = useState<number>(200);
  useEffect(() => {
    const parent = containerRef.current?.parentElement;
    if (!parent) return;
    const update_height = () => {
      const parent_height = parent.getBoundingClientRect().height;
      const next_height = Math.max(
        MIN_BAR_HEIGHT_PX,
        Math.round(parent_height * BAR_HEIGHT_RATIO),
      );
      setBarHeightPx(next_height);
    };
    update_height();
    const observer = new ResizeObserver(update_height);
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = BAR_WIDTH_PX * dpr;
    canvas.height = height_px * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (let y = 0; y < height_px; y++) {
      const t = height_px === 1 ? 0.5 : 1 - y / (height_px - 1);
      const value = min + (max - min) * t;
      const [r, g, b] = get_color(POTENTIAL_COLORS, min, max, value);
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(0, y, BAR_WIDTH_PX, 1);
    }
  }, [min, max, height_px]);
  const tick_values = Array.from({ length: TICKS }, (_, i) => {
    const t = 1 - i / (TICKS - 1);
    return min + (max - min) * t;
  });
  const formatTick = (v: number) => {
    if (!Number.isFinite(v)) return '-';
    const abs = Math.abs(v);
    if (abs !== 0 && (abs >= 1e4 || abs < 1e-2)) {
      return v.toExponential(2);
    }
    return Number(v.toPrecision(3)).toString();
  };
  return (
    <Box
      ref={containerRef}
      position="absolute"
      top="50%"
      right="16px"
      transform="translateY(-50%)"
      zIndex={10}
      pointerEvents="none"
      bg="bg.panel/85"
      backdropFilter="blur(6px)"
      borderWidth="1px"
      borderRadius="md"
      px={2.5}
      py={2}
      boxShadow="sm"
    >
      {unit && (
        <Text fontSize="xs" fontWeight="semibold" mb={1.5} textAlign="center">
          {unit}
        </Text>
      )}
      <Flex align="stretch" gap={2}>
        <Box
          as="canvas"
          ref={canvasRef}
          w={`${BAR_WIDTH_PX}px`}
          h={`${height_px}px`}
          borderRadius="xs"
          borderWidth="1px"
          display="block"
        />
        <Flex
          direction="column"
          justify="space-between"
          h={`${height_px}px`}
          fontSize="xs"
          fontVariantNumeric="tabular-nums"
          lineHeight="1"
        >
          {tick_values.map((val, idx) => (
            <Flex key={idx} align="center" gap={1}>
              <Box w="4px" h="1px" bg="fg.muted" />
              <Text>{formatTick(val)}</Text>
            </Flex>
          ))}
        </Flex>
      </Flex>
    </Box>
  );
}
