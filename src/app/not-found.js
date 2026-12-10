import Link from "next/link";
import { Puff } from "@/components/PackArt";

export default function NotFound() {
  return (
    <div className="shell py-28 text-center">
      <Puff size={72} className="floaty mx-auto" />
      <h1 className="mt-6 text-5xl font-semibold text-cream">This page has popped off.</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">We could not find what you were looking for. The makhana is still where it should be.</p>
      <Link href="/shop" className="btn btn-primary mt-8">Go to the shop</Link>
    </div>
  );
}
