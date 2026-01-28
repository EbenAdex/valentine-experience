type Props = {
  label: string;
  onClick: () => void;
};

export default function Button({ label, onClick }: Props) {
  return (
    <button className="primary-btn" onClick={onClick}>
      {label}
    </button>
  );
}
