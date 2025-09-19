interface LevelInfoProps {
  level: number;
  selected: string | null;
}

export default function LevelInfo({ level, selected }: LevelInfoProps) {
  return (
    <div className="text-center mb-4">
      <p className="text-lg font-semibold">Level {level + 1}</p>
      {selected && <p className="mt-2 text-black-700">You selected: {selected} — revealing...</p>}
    </div>
  );
}
