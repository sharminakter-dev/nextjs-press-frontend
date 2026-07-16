
import Link from "next/link";
import LikeButton from "./ui/LikeButton";

export default function Home() {
  console.log("Root Route");;
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      Hello NEXT JS

      Blog Page <Link href={"/blogs/1"}>Blogs</Link>

      <LikeButton/>
    </div>
  );
}
