import ReactableText3D, {
  type ReactableText3DProps,
} from "./reactable-text-3d";

interface Seperator3DProps extends Omit<ReactableText3DProps, "children"> {
  children: string;
}

export default function Seperator3D(props: Seperator3DProps) {
  return (
    <div className="w-full h-fit flex flex-row items-center justify-center gap-4 sm:gap-xl my-6 sm:my-xl">
      <div className="flex-1 h-0.5 bg-input min-w-4" />

      <ReactableText3D {...props}>{props.children}</ReactableText3D>

      <div className="flex-1 h-0.5 bg-input min-w-4" />
    </div>
  );
}
