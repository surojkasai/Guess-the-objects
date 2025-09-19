interface OptionsProps {
  options: string[];
  handleGuess: (option: string) => void;
  selected: string | null;
}

export default function Options({ options, handleGuess, selected }: OptionsProps) {
  return (
    <div className="grid grid-cols-3 gap-4 mt-6 w-full max-w-md">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => handleGuess(opt)}
          disabled={!!selected}
          className="bg-orange-500 text-white py-2 px-4 rounded hover:bg-orange-600 transition-colors disabled:opacity-50"
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
