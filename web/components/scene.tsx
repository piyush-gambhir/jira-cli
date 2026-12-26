import { Box, Canvas, Move, type SceneProps, Text } from '@/components/scene-kit';

const columns = ['To Do', 'In Progress', 'In Review', 'Done'];
const cards = [
  { key: 'SHOP-405', lines: ['Save cart', 'across', 'devices'], column: 0, row: 0 },
  { key: 'SHOP-412', lines: ['Checkout fails', 'when a coupon', 'expires'], column: 1, row: 0 },
  { key: 'SHOP-408', lines: ['Show delivery', 'estimate in', 'cart'], column: 2, row: 0 },
  { key: 'SHOP-399', lines: ['Index orders', 'by customer'], column: 3, row: 0 },
  { key: 'SHOP-413', lines: ['Cart total is', 'off by one', 'cent'], column: 0, row: 1 },
];

/** One sprint board that every request changes. */
export function Scene({ session, step, done }: SceneProps) {
  const dealt = session > 0 || step >= 2;
  const filed = session === 2 || (session === 1 && step >= 1);
  const reviewed = session === 2 && step >= 2;
  return (
    <Canvas>
      <Text x={14} y={30} size={18} bold>
        Sprint 31
      </Text>
      <Text x={466} y={30} anchor="end" color="soft">
        Faster checkout
      </Text>
      {columns.map((name, index) => (
        <g key={name} transform={`translate(${8 + index * 117} 48)`}>
          <Box w={113} h={304} r={12} />
          <Text x={12} y={27} size={13} color="soft">
            {name}
          </Text>
        </g>
      ))}
      {cards.map(({ key, lines, column, row }, index) => {
        const isNew = key === 'SHOP-413';
        const isFix = key === 'SHOP-412';
        const moved = isFix && reviewed;
        const show = isNew ? filed : dealt;
        const lit = (isNew && session === 1) || (isFix && session === 2 && step >= 1);
        const faded = session === 0 && done && column === 3;
        return (
          <Move
            key={key}
            x={14 + (moved ? 2 : column) * 117}
            y={(show ? 88 : 30) + (moved ? 1 : row) * 104}
            show={show}
            delay={session === 0 && !done ? index * 130 : 0}
            className={lit ? 'scene-lift' : undefined}
          >
            <g className="scene-fill" style={{ opacity: faded ? 0.35 : 1 }}>
              <Box w={101} h={94} r={9} fill={lit ? 'accent' : 'page'} />
              <text x="11" y="25" fontSize="12.5" fontWeight="600" fill={lit ? '#17191c' : 'var(--brand)'}>
                {key}
              </text>
              {lines.map((line, index) => (
                <text key={line} x="11" y={45 + index * 17} fontSize="11.6" fontWeight="450" fill={lit ? '#17191c' : 'var(--ink)'}>
                  {line}
                </text>
              ))}
            </g>
          </Move>
        );
      })}
    </Canvas>
  );
}
