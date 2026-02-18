import { useState } from "react";
import type { Image } from "../types/image";
import ImageItem from "./ImageItem";

const initialImages: Image[] = Array.from({ length: 6 }, (_, i) => ({
  id: (i + 1).toString(),
  url: `https://picsum.photos/300/200?random=${i + 1}`,
}));

export default function Gallery() {
  const [images, setImages] = useState<Image[]>(initialImages);
  return (
    <div>
      <h2>Images</h2>

      {images.map((image, index) => (
        <ImageItem
    key={image.id}
    image={image}
    isFeatured={index === 0} // solo la primera es destacada
  />
      ))}
    </div>
  );
}
