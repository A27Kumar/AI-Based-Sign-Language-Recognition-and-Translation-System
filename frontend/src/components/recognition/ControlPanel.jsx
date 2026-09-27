import {
  Camera,
  CameraOff,
  Upload,
  Languages,
  Volume2,
  Copy,
  Trash2,
} from "lucide-react";

import "./ControlPanel.css";

const ControlPanel = ({
  startCamera,
  stopCamera,
  isCameraOn,
  openImagePicker,
  onClear,
  onCopy,
  onTranslate,
  onSpeak,
}) => {
  return (
    <div className="control-card">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="control-header">

        <h2>
          Controls
        </h2>

        <p>
          Camera recognition and translation controls
        </p>

      </div>


      {/* =====================================================
          BUTTON GRID
      ====================================================== */}

      <div className="control-grid">

        {/* START CAMERA */}

        <button
          type="button"
          onClick={startCamera}
          disabled={isCameraOn}
          className={`control-button ${
            isCameraOn
              ? "control-button-disabled control-button-camera"
              : "control-button-camera"
          }`}
        >
          <Camera size={20} />

          <span>
            Start Camera
          </span>
        </button>


        {/* STOP CAMERA */}

        <button
          type="button"
          onClick={stopCamera}
          disabled={!isCameraOn}
          className={`control-button ${
            !isCameraOn
              ? "control-button-disabled control-button-stop"
              : "control-button-stop"
          }`}
        >
          <CameraOff size={20} />

          <span>
            Stop Camera
          </span>
        </button>


        {/* UPLOAD IMAGE */}

        <button
          type="button"
          onClick={openImagePicker}
          className="control-button control-button-upload"
        >
          <Upload size={20} />

          <span>
            Upload Image
          </span>
        </button>


        {/* TRANSLATE */}

        <button
          type="button"
          onClick={onTranslate}
          className="control-button control-button-translate"
        >
          <Languages size={20} />

          <span>
            Translate
          </span>
        </button>


        {/* SPEAK */}

        <button
          type="button"
          onClick={onSpeak}
          className="control-button control-button-speak"
        >
          <Volume2 size={20} />

          <span>
            Speak
          </span>
        </button>


        {/* COPY */}

        <button
          type="button"
          onClick={onCopy}
          className="control-button control-button-copy"
        >
          <Copy size={20} />

          <span>
            Copy
          </span>
        </button>


        {/* CLEAR */}

        <button
          type="button"
          onClick={onClear}
          className="control-button control-button-clear"
        >
          <Trash2 size={20} />

          <span>
            Clear
          </span>
        </button>

      </div>

    </div>
  );
};

export default ControlPanel;