import { useState } from "react";
import { compressImage } from "../utils/imageUtils";

export default function ImageUpload({ onChange }) {
  const [preview, setPreview] = useState(null);

  const handleFile = async e => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Solo se permiten imágenes");
      return;
    }

    const compressed = await compressImage(file);
    setPreview(URL.createObjectURL(compressed));
    onChange(compressed);
  };

  return (
    <div className="field">
      <input type="file" accept="image/*" onChange={handleFile} />

      {preview && (
        <div className="image-preview">
          <img src={preview} alt="Preview" />
        </div>
      )}
    </div>
  );
}
