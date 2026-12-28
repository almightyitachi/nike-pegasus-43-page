type Props = { soldOut: boolean; maxed: boolean; added: boolean; onAdd: () => void };

export default function AddToBag({ soldOut, maxed, added, onAdd }: Props) {
  let label = "Add to bag";
  if (soldOut) label = "Sold out";
  else if (maxed) label = "All available pairs in bag";
  else if (added) label = "Added. Add another";

  return (
    <div className="buy">
      <button type="button" className="primary" disabled={soldOut || maxed} onClick={onAdd}>
        {label}
      </button>
    </div>
  );
}
