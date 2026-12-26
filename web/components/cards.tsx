import {
  ACCENT,
  BAD,
  Command,
  Cross,
  DEEP,
  FOG,
  GOOD,
  INK,
  Line,
  NIGHT,
  PANEL,
  Pill,
  R,
  SOFT,
  SUN,
  Sheet,
  T,
  Tick,
} from '@/components/card-kit';

const Face = ({ x, y, name, fill }: { x: number; y: number; name: string; fill: string }) => (
  <>
    <circle cx={x} cy={y} r="8" style={{ fill }} />
    <T x={x} y={y + 2.8} size={8} weight={600} fill="#ffffff" middle>
      {name}
    </T>
  </>
);
const columns = [
  { name: 'To do', color: '#d9dce3', issues: ['Save cart', 'Fix emails'] },
  { name: 'Doing', color: ACCENT, issues: ['Coupons'] },
  { name: 'Done', color: '#5dc879', issues: ['Search', 'New footer', 'Tax rates'] },
];

/** Sprint 31, on the wall. */
export const cards = [
  <Sheet key="issue">
    <R x={16} y={18} w={15} h={15} r={4} fill={BAD} />
    <circle cx="23.5" cy="25.5" r="3.4" style={{ fill: '#ffffff' }} />
    <T x={37} y={29.5} size={10} weight={600} fill={SOFT}>
      SHOP-412
    </T>
    <T y={56} size={16} weight={600}>
      <tspan x={16}>Checkout fails when</tspan>
      <tspan x={16} dy={18}>
        a coupon expires
      </tspan>
    </T>
    <Pill x={16} y={86} w={62} fill={DEEP}>
      In progress
    </Pill>
    {[
      ['Priority', 'High'],
      ['Assignee', 'Maya Chen'],
      ['Sprint', 'Sprint 31'],
    ].map(([label, value], index) => (
      <g key={label}>
        <T y={122 + index * 18} size={9} fill={SOFT}>
          {label}
        </T>
        <T x={74} y={122 + index * 18} size={9} weight={600}>
          {value}
        </T>
      </g>
    ))}
    <R x={12} y={174} w={176} h={44} r={8} fill="#f1f3f6" />
    <Face x={28} y={190} name="S" fill="#7a55d1" />
    <T x={42} y={188} size={8} weight={600}>
      Sam Ortiz
    </T>
    <T x={42} y={201} size={8.5}>
      I can repeat this on staging.
    </T>
    <Command>jira issue get SHOP-412</Command>
  </Sheet>,
  <Sheet key="note" fill={SUN}>
    <T y={34} size={10} weight={600}>
      Sprint 31
    </T>
    <T y={76} size={34} weight={600}>
      <tspan x={16}>Make</tspan>
      <tspan x={16} dy={34}>
        checkout
      </tspan>
      <tspan x={16} dy={34}>
        faster
      </tspan>
    </T>
    <Line d="M18 156q34-7 70-2t42-2" color={INK} width={3} />
    <T y={190} size={9.5} weight={500}>
      <tspan x={16}>Ends Friday.</tspan>
      <tspan x={16} dy={13}>
        One of four issues done.
      </tspan>
    </T>
    <Command fill={INK}>jira sprint list --board 12</Command>
  </Sheet>,
  <Sheet key="board" fill="#e7f1f8">
    <T y={30} size={14} weight={600}>
      Shop board
    </T>
    {columns.map(({ name, color, issues }, column) => (
      <g key={name}>
        <R x={8 + column * 62} y={42} w={59} h={184} r={8} fill="#cfe1ed" />
        <T x={15 + column * 62} y={57} size={9} weight={600}>
          {name}
        </T>
        {issues.map((issue, index) => (
          <g key={issue}>
            <R x={12 + column * 62} y={65 + index * 45} w={51} h={40} r={6} fill="#ffffff" />
            <R x={17 + column * 62} y={71 + index * 45} w={16} h={5} r={2.5} fill={color} />
            <T x={17 + column * 62} y={88 + index * 45} size={7.4} weight={600}>
              {issue}
            </T>
            <R x={17 + column * 62} y={94 + index * 45} w={28} h={3} r={1.5} fill="#dfe3e8" />
          </g>
        ))}
      </g>
    ))}
    <Command>jira board issues 12</Command>
  </Sheet>,
  <Sheet key="bug" fill="#ff7a5c">
    <T y={32} size={10} weight={600}>
      SHOP-413
    </T>
    <T y={56} size={18} weight={600}>
      <tspan x={16}>The total is off</tspan>
      <tspan x={16} dy={20}>
        by one cent
      </tspan>
    </T>
    <path
      d="M24 94H176V222l-9.5-7-9.5 7-9.5-7-9.5 7-9.5-7-9.5 7-9.5-7-9.5 7-9.5-7-9.5 7-9.5-7-9.5 7-9.5-7-9.5 7-9.5-7-9.5 7Z"
      style={{ fill: '#ffffff' }}
    />
    {[
      ['Boots', '$17.50'],
      ['Socks', '$2.49'],
    ].map(([item, price], index) => (
      <g key={item}>
        <T x={36} y={116 + index * 17} size={10}>
          {item}
        </T>
        <T x={164} y={116 + index * 17} size={10} end>
          {price}
        </T>
      </g>
    ))}
    <Line d="M36 144H164" color={INK} dash="3 3" />
    <T x={36} y={172} size={12} weight={600}>
      Total
    </T>
    <T x={164} y={174} size={21} weight={600} fill={BAD} end>
      $20.00
    </T>
    <T x={164} y={194} size={9} fill={SOFT} end>
      Should be $19.99
    </T>
    <Command fill={INK}>jira issue create --type Bug</Command>
  </Sheet>,
  <Sheet key="done" fill={ACCENT}>
    <T y={32} size={13} weight={600}>
      Ready for review
    </T>
    <R x={12} y={48} w={176} h={52} r={10} fill="#ffffff" />
    <T x={24} y={70} size={11} weight={600}>
      In progress
    </T>
    <T x={24} y={86} size={8.5} fill={SOFT}>
      since Tuesday
    </T>
    <Line d="M100 108V132M89 122l11 11 11-11" color={INK} width={5} />
    <R x={12} y={142} w={176} h={66} r={10} fill={INK} />
    <circle cx="38" cy="175" r="14" style={{ fill: ACCENT }} />
    <Tick x={38} y={175} s={1.6} color={INK} />
    <T x={64} y={172} size={16} weight={600} fill="#ffffff">
      In review
    </T>
    <T x={64} y={187} size={8.5} fill={FOG}>
      SHOP-412, just now
    </T>
    <Command fill={INK}>jira issue transition SHOP-412</Command>
  </Sheet>,
  <Sheet key="mine" fill={NIGHT}>
    <T y={30} size={14} weight={600} fill="#ffffff">
      Assigned to Maya
    </T>
    {[
      ['SHOP-412', 'Coupon bug', BAD],
      ['SHOP-408', 'Delivery estimate', GOOD],
      ['SHOP-401', 'Rotate the secret', ACCENT],
      ['SHOP-397', 'Email time zone', BAD],
    ].map(([key, summary, color], index) => (
      <g key={key}>
        <R x={10} y={44 + index * 42} w={180} h={37} r={8} fill={PANEL} />
        <R x={19} y={55 + index * 42} w={15} h={15} r={4} fill={color} />
        {color === BAD ? <Cross x={26.5} y={62.5 + index * 42} s={0.8} /> : <Tick x={26.5} y={62.5 + index * 42} s={0.8} />}
        <T x={43} y={60 + index * 42} size={9.5} weight={600} fill="#ffffff">
          {summary}
        </T>
        <T x={43} y={72 + index * 42} size={8} fill={FOG}>
          {key}
        </T>
      </g>
    ))}
    <Command fill={FOG}>jira issue list --mine</Command>
  </Sheet>,
];
