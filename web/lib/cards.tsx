import {
  ACCENT,
  BAD,
  type CardData,
  CORAL,
  DEEP,
  DEEPER,
  FOG,
  GOOD,
  HIGHLIGHT,
  INK,
  Line,
  R,
  SOFT,
  T,
  Tick,
} from '@/components/card-kit';

const mine = [
  ['SHOP-412', 'Coupon bug', BAD],
  ['SHOP-408', 'Delivery estimate', GOOD],
  ['SHOP-401', 'Payment secret', ACCENT],
  ['SHOP-397', 'Email time zone', BAD],
] as const;

/** Sprint 31, on the wall. Each card shows only what its command prints, with the facts of demo.json. */
export const cards: CardData[] = [
  {
    command: 'jira issue get SHOP-412',
    fill: '#ffffff',
    face: (
      <>
        <R x={16} y={18} w={17} h={17} r={5} fill={BAD} />
        <circle cx="24.5" cy="26.5" r="4" style={{ fill: '#ffffff' }} />
        <T x={40} y={30.5} size={12} weight={600} fill={SOFT}>
          SHOP-412
        </T>
        <T y={62} size={20} weight={650}>
          <tspan x={16}>Checkout fails</tspan>
          <tspan x={16} dy={22}>
            when a coupon
          </tspan>
          <tspan x={16} dy={22}>
            expires
          </tspan>
        </T>
        {[
          ['Type', 'Bug'],
          ['Status', 'In Progress'],
          ['Priority', 'High'],
          ['Assignee', 'Maya Chen'],
        ].map(([label, value], index) => (
          <g key={label}>
            <T y={138 + index * 21} size={11.5} fill={SOFT}>
              {label}
            </T>
            <T x={184} y={138 + index * 21} size={11.5} weight={600} end>
              {value}
            </T>
          </g>
        ))}
      </>
    ),
  },
  {
    command: 'jira sprint list --board 12 --state active',
    fill: HIGHLIGHT,
    face: (
      <>
        <T y={34} size={13} weight={600}>
          Sprint 31
        </T>
        <T y={98} size={42} weight={650}>
          <tspan x={15}>Faster</tspan>
          <tspan x={15} dy={41}>
            checkout
          </tspan>
        </T>
        <Line d="M18 158q40-8 86-2t70-3" width={4} />
        {[
          ['ID', '31'],
          ['State', 'active'],
        ].map(([label, value], index) => (
          <g key={label}>
            <T y={186 + index * 19} size={12}>
              {label}
            </T>
            <T x={184} y={186 + index * 19} size={12} weight={600} end>
              {value}
            </T>
          </g>
        ))}
      </>
    ),
  },
  {
    command: 'jira issue create -p SHOP --type Bug --summary "Cart total is off by one cent"',
    fill: CORAL,
    face: (
      <>
        <T y={32} size={12} weight={600}>
          SHOP-413, new
        </T>
        <T y={59} size={20} weight={650}>
          <tspan x={16}>Cart total is off</tspan>
          <tspan x={16} dy={22}>
            by one cent
          </tspan>
        </T>
        <path
          d="M16 96H184V206l-10.5-7-10.5 7-10.5-7-10.5 7-10.5-7-10.5 7-10.5-7-10.5 7-10.5-7-10.5 7-10.5-7-10.5 7-10.5-7-10.5 7-10.5-7-10.5 7Z"
          style={{ fill: '#ffffff' }}
        />
        {[
          ['Boots', '$17.50'],
          ['Socks', '$2.49'],
        ].map(([item, price], index) => (
          <g key={item}>
            <T x={28} y={118 + index * 18} size={12}>
              {item}
            </T>
            <T x={172} y={118 + index * 18} size={12} end>
              {price}
            </T>
          </g>
        ))}
        <Line d="M28 146H172" dash="3 4" />
        <T x={28} y={172} size={13} weight={600}>
          Total
        </T>
        <T x={172} y={174} size={24} weight={650} fill={BAD} end>
          $20.00
        </T>
        <T x={172} y={189} size={10.5} fill={SOFT} end>
          Should be $19.99
        </T>
      </>
    ),
  },
  {
    command: 'jira issue transition SHOP-412 "In Review"',
    fill: ACCENT,
    face: (
      <>
        <T y={36} size={20} weight={650}>
          Ready for review
        </T>
        <R x={12} y={52} w={176} h={50} r={10} fill="#ffffff" />
        <T x={26} y={74} size={14} weight={600}>
          In Progress
        </T>
        <T x={26} y={90} size={11} fill={SOFT}>
          SHOP-412, before
        </T>
        <Line d="M100 110V132M90 123l10 10 10-10" width={5} />
        <R x={12} y={142} w={176} h={64} r={10} fill={INK} />
        <circle cx="40" cy="174" r="15" style={{ fill: HIGHLIGHT }} />
        <Tick x={40} y={174} s={1.7} color={INK} />
        <T x={66} y={172} size={18} weight={650} fill="#ffffff">
          In Review
        </T>
        <T x={66} y={188} size={11} fill={FOG}>
          SHOP-412, now
        </T>
      </>
    ),
  },
  {
    command: 'jira issue list --mine',
    fill: DEEP,
    dark: true,
    face: (
      <>
        <T y={36} size={20} weight={650} fill="#ffffff">
          Assigned to Maya
        </T>
        {mine.map(([key, summary, color], index) => (
          <g key={key}>
            <R x={12} y={51 + index * 40} w={176} h={36} r={8} fill={DEEPER} />
            <R x={22} y={61 + index * 40} w={16} h={16} r={5} fill={color} />
            {color === BAD ? (
              <circle cx={30} cy={69 + index * 40} r={3.6} style={{ fill: '#ffffff' }} />
            ) : (
              <Tick x={30} y={69 + index * 40} s={0.8} color={color === ACCENT ? INK : '#ffffff'} />
            )}
            <T x={48} y={67 + index * 40} size={12} weight={600} fill="#ffffff">
              {summary}
            </T>
            <T x={48} y={80 + index * 40} size={10.5} fill={FOG}>
              {key}
            </T>
          </g>
        ))}
      </>
    ),
  },
];
