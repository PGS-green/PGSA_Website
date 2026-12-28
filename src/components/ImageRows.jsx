import { Link } from "react-router-dom";
import { asset, HOME_ROWS } from "../data";

/* Each track holds the row four times and travels exactly half its own width,
   so the loop has no visible join even on very wide screens. */
const Row = ({ images, reverse }) => (
  <div className="overflow-hidden" data-testid={reverse ? "home-row-2" : "home-row-1"}>
    <div className={`image-track ${reverse ? "to-left" : "to-right"}`}>
      {[0, 1, 2, 3].map((copy) =>
        images.map(([file, width, alt]) => (
          <img
            key={`${copy}-${file}`}
            src={asset(`home/${file}`)}
            alt={copy === 0 ? alt : ""}
            aria-hidden={copy > 0 || undefined}
            width={width}
            height={560}
            decoding="async"
            className="h-40 sm:h-56 lg:h-72 w-auto max-w-none shrink-0 mr-3 lg:mr-4 grayscale"
          />
        ))
      )}
    </div>
  </div>
);

export default function ImageRows() {
  return (
    <section aria-label="Selected projects" data-testid="home-image-rows" className="bg-white py-10 lg:py-14">
      <div className="space-y-3 lg:space-y-4">
        <Row images={HOME_ROWS[0]} />
        <Row images={HOME_ROWS[1]} reverse />
      </div>
      <div className="px-6 sm:px-10 lg:px-16 mt-6">
        <Link
          to="/our-works"
          className="inline-flex items-center min-h-[44px] text-sm underline underline-offset-4"
        >
          View the project gallery
        </Link>
      </div>
    </section>
  );
}
