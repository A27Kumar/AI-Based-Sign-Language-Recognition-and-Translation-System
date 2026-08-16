import { forwardRef, useImperativeHandle, useRef } from "react";

const ImageUpload = forwardRef(({ onImageSelect }, ref) => {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    openPicker() {
      inputRef.current.click();
    },
  }));

  const handleChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    onImageSelect({
      file,
      preview: URL.createObjectURL(file),
    });
  };

  return (
    <input
      ref={inputRef}
      type="file"
      accept="image/*"
      className="hidden"
      onChange={handleChange}
    />
  );
});

export default ImageUpload;