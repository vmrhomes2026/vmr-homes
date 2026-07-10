import { useState } from "react";

import gallery from "../../data/gallery";

import SectionContainer from "../ui/SectionContainer";
import GalleryCard from "./GalleryCard";
import PrimaryButton from "../ui/PrimaryButton";

export default function GalleryGrid() {
  const [visible, setVisible] = useState(6);

  return (
    <section className="bg-gray-50 py-24">
      <SectionContainer>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {gallery.slice(0, visible).map((item) => (
            <GalleryCard
              key={item.id}
              image={item.image}
            />
          ))}

        </div>

        {visible < gallery.length && (
          <div className="mt-14 text-center">
            <PrimaryButton onClick={() => setVisible((prev) => prev + 3)}>
              Load More
            </PrimaryButton>
          </div>
        )}

      </SectionContainer>
    </section>
  );
}
