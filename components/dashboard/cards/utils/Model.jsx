import "@google/model-viewer";

// since typescript cant handle webcomponents inside react components
// this is a jsx file

export default function Model({ url, alt }) {
  return (
    <model-viewer
      src={url}
      alt={alt}
      poster="/ywa_loading.png"
      shadow-intensity="1"
      camera-controls
      auto-rotate
      ar
      style={{ width: "100%", height: "100%" }}
    />
  );
}
