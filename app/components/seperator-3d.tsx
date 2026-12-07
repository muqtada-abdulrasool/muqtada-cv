import ReactableText3D, {
  type ReactableText3DProps,
} from "./reactable-text-3d";

interface Seperator3DProps extends Omit<ReactableText3DProps, "children"> {
  children: string;
}

export default function Seperator3D(props: Seperator3DProps) {
  return (
    <div className="w-full h-fit flex flex-row items-center justify-center gap-4 sm:gap-xl my-6 sm:my-xl">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-400/35 to-blue-400/60 min-w-4" />

      <ReactableText3D {...props}>{props.children}</ReactableText3D>

      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-blue-400/35 to-blue-400/60 min-w-4" />
    </div>
  );
}
