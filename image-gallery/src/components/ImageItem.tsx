// ImageItem.tsx
import type { Image } from "../types/image";
import "./ImageItems.css";

interface Props {
  image: Image;
  isFeatured?: boolean;
}

export default function ImageItem({ image, isFeatured }: Props) {
  return (
    <div className={`image-item ${isFeatured ? "featured" : ""}`}>
      {isFeatured && <strong>Featured</strong>}
      {<br></br>}
      <img src={image.url} alt={`Imagen ${image.id}`} />
    </div>
  );
}
