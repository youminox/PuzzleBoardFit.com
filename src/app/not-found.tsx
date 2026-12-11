import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="font-mono text-sm font-bold uppercase tracking-wider text-[#b45309]">
        404 · Missing Piece
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0f1b24]">
        We Couldn&apos;t Find That Puzzle Board Guide
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-sm text-[#4b5c6b]">
        Use our interactive Puzzle Board Fit Finder or browse all 10 dimension and storage hubs to
        match your finished puzzle size to the right board.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/#finder" className="btn btn-primary text-sm">
          Open Board Fit Finder
        </Link>
        <Link href="/guides/" className="btn btn-ghost text-sm">
          Browse All Guides
        </Link>
      </div>
    </div>
  );
}
