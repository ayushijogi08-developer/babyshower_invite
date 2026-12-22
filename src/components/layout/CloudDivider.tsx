interface CloudDividerProps {
  flip?: boolean;
}

export function CloudDivider({ flip = false }: CloudDividerProps) {
  return (
    <div
      className="w-full py-2 px-4 overflow-hidden select-none pointer-events-none flex justify-center"
      aria-hidden="true"
    >
      <img
        src="/assets/divider-gold.png"
        alt=""
        width={860}
        height={72}
        loading="lazy"
        className={`w-full aspect-[12/1] object-contain ${flip ? 'rotate-180' : ''}`}
      />
    </div>
  );
}
