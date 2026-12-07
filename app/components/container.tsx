interface ContainerProps {
  children?: React.ReactNode;
}

export default function Container({ children }: ContainerProps) {
  return (
    <div className="w-full max-w-220 h-fit flex flex-col gap-md z-index-front bg-gradient-to-b from-[#0a2260]/94 via-[#061642]/95 to-[#040d28]/97 border border-[#3b82f6]/40 border-t-[#60a5fa]/55 shadow-[0_14px_40px_rgba(0,0,0,0.75)] rounded-lg p-4 sm:p-lg dark font-['Helvetica'] overflow-x-clip">
      {children}
    </div>
  );
}
