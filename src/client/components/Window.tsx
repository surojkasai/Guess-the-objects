interface WindowProps {
  image: string;
  revealed: boolean;
}

export default function Window({ image, revealed }: WindowProps) {
  return (
    <div className="relative w-[260px] h-[260px] mt-6 perspective-1000">
      {/* Hidden object */}
      <img
        src={image}
        alt="hidden object"
        className="absolute inset-0 w-full h-full object-contain rounded bg-white"
      />

      {/* 4 window panes */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute w-1/2 h-1/2 bg-orange-500 text-white flex items-center justify-center font-bold transition-transform duration-700"
          style={{
            top: i < 2 ? "0" : "50%",
            left: i % 2 === 0 ? "0" : "50%",
            transformOrigin:
              i === 0
                ? "left top"
                : i === 1
                ? "right top"
                : i === 2
                ? "left bottom"
                : "right bottom",
            transform: revealed
              ? i % 2 === 0
                ? "rotateY(-110deg)"
                : "rotateY(110deg)"
              : "none",
          }}
        >
          Window {i + 1}
        </div>
      ))}
    </div>
  );
}
