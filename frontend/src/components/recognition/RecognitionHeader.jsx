import { ScanSearch, Sparkles } from "lucide-react";

import "./RecognitionHeader.css";

const RecognitionHeader = () => {
  return (
    <div className="recognition-header">

      <div className="recognition-header-content">

        {/* ================= LEFT CONTENT ================= */}

        <div className="recognition-header-left">

          <div className="recognition-header-label">

            <ScanSearch size={18} />

            <span>
              Indian Sign Language Recognition
            </span>

          </div>


          <h1 className="recognition-title">
            Indian Sign Language Recognition
          </h1>


          <p className="recognition-description">
            Detect Indian Sign Language hand gestures in real-time
            and translate them into meaningful text.
          </p>

        </div>


        {/* ================= RIGHT BADGE ================= */}

        <div className="recognition-ai-badge">

          <div className="recognition-ai-icon">

            <Sparkles size={18} />

          </div>


          <div className="recognition-ai-text">

            <p>
              Indian Sign Language
            </p>

            <span>
              Real-time Recognition
            </span>

          </div>

        </div>

      </div>

    </div>
  );
};

export default RecognitionHeader;