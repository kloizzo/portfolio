import Image from "next/image";
import type { ProjectImage } from "@/types/project";

type ProjectGalleryProps = {
  images: ProjectImage[];
};

export default function ProjectGallery({ images }: ProjectGalleryProps) {
  if (!images.length) return null;

  return (
    <section>
      <h2>Project Gallery</h2>

      {images.map((image) => (
        <figure key={image.src}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            style={{ width: "100%", height: "auto" }}
          />

          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      ))}
    </section>
  );
}
