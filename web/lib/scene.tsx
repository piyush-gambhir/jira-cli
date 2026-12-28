import { cn } from '@/lib/utils';

const columns = ['To Do', 'In Progress', 'In Review', 'Done'];

const board = [
  { key: 'SHOP-405', title: 'Save cart across devices', column: 0 },
  { key: 'SHOP-412', title: 'Checkout fails when a coupon expires', column: 1 },
  { key: 'SHOP-408', title: 'Show delivery estimate in cart', column: 2 },
  { key: 'SHOP-399', title: 'Index orders by customer', column: 3 },
];

/** The sprint after each request. The issue that changed is filled in. */
const results = [
  { cards: board },
  // A new issue starts in the backlog: `issue create` does not put it in a sprint.
  { cards: board, backlog: { key: 'SHOP-413', title: 'Cart total is off by one cent' } },
  {
    cards: board.map((card) => (card.key === 'SHOP-412' ? { ...card, column: 2 } : card)),
    changed: 'SHOP-412',
  },
];

export function Scene({ session }: { session: number }) {
  const { cards, changed, backlog } = results[session];

  return (
    <div className="@container flex h-full flex-col">
      <p className="mb-3 flex justify-between px-1 text-sm text-soft">
        <span>Sprint 31</span>
        <span>Faster checkout</span>
      </p>
      <div className="grid flex-1 grid-cols-2 gap-2 @md:grid-cols-4">
        {columns.map((name, column) => (
          <div key={name} className="rounded-lg bg-page p-1.5 pb-3">
            <h5 className="px-1.5 py-1.5 text-[0.8125rem] font-medium text-soft">{name}</h5>
            <ul className="grid gap-1.5">
              {cards
                .filter((card) => card.column === column)
                .map(({ key, title }) => (
                  <li key={key}>
                    <Issue id={key} title={title} changed={key === changed} />
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
      {backlog ? (
        <div className="mt-2 rounded-lg bg-page p-1.5">
          <h5 className="px-1.5 py-1.5 text-[0.8125rem] font-medium text-soft">
            Backlog, not in the sprint yet
          </h5>
          <Issue id={backlog.key} title={backlog.title} changed />
        </div>
      ) : null}
    </div>
  );
}

function Issue({ id, title, changed }: { id: string; title: string; changed: boolean }) {
  return (
    <div
      className={cn(
        'rounded-md p-2 text-[0.8125rem] leading-snug',
        changed ? 'bg-accent text-on-accent' : 'bg-lift',
      )}
    >
      <span className={cn('mb-0.5 block font-semibold', !changed && 'text-accent-ink')}>{id}</span>
      {title}
    </div>
  );
}
