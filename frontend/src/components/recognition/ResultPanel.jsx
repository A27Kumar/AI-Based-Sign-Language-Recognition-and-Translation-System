import {
  Languages,
  CheckCircle2,
  Loader2,
  ScanSearch,
  Target,
  MessageSquareText,
} from "lucide-react";

import "./ResultPanel.css";

const ResultPanel = ({
    prediction,
  onFeedback,
  targetLanguage,
  onLanguageChange,
}) => {
  return (
    <div className="result-card">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="result-card-header">

        <div className="result-header-left">

          <div className="result-header-icon">
            <ScanSearch size={19} />
          </div>

          <div>
            <h2>
              Prediction Result
            </h2>

            <p>
              Indian Sign Language recognition output
            </p>
          </div>

        </div>


        {/* ================= STATUS ================= */}

        <div
          className={`result-status ${
            prediction.loading
              ? "result-status-processing"
              : prediction.text
              ? "result-status-complete"
              : "result-status-waiting"
          }`}
        >

          {prediction.loading ? (
            <>
              <Loader2
                size={16}
                className="result-spin"
              />

              <span>
                Processing
              </span>
            </>
          ) : prediction.text ? (
            <>
              <CheckCircle2 size={16} />

              <span>
                Complete
              </span>
            </>
          ) : (
            <>
              <span className="result-status-dot" />

              <span>
                Waiting
              </span>
            </>
          )}

        </div>

      </div>


      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="result-content">


        {/* =================================================
            RECOGNIZED TEXT
        ================================================== */}

        <div className="result-section">

          <div className="result-section-heading">

            <p>
              Recognized Text
            </p>

            <span>
              OUTPUT
            </span>

          </div>


          <div className="result-output-box">

            {prediction.loading ? (

              <div className="result-loading">

                <Loader2
                  size={18}
                  className="result-spin result-cyan"
                />

                <span>
                  Recognizing sign...
                </span>

              </div>

            ) : prediction.text ? (

              <p className="recognized-text">
                {prediction.text}
              </p>

            ) : (

              <div className="result-empty">

                <ScanSearch size={19} />

                <p>
                  Waiting for recognition...
                </p>

              </div>

            )}

          </div>

        </div>


        {/* =================================================
            CONFIDENCE
        ================================================== */}

        <div className="result-section">

          <div className="result-section-heading">

            <div className="confidence-title">

              <Target size={16} />

              <p>
                Confidence
              </p>

            </div>

            <span>
              ACCURACY
            </span>

          </div>


          <div className="confidence-box">

            <div className="confidence-top">

              <p className="confidence-value">

                {prediction.loading
                  ? "..."
                  : prediction.confidence || "--"}

              </p>


              {!prediction.loading &&
                prediction.confidence && (

                  <span className="confidence-badge">
                    High Confidence
                  </span>

                )}

            </div>


            {/* ================= PROGRESS ================= */}

            <div className="confidence-progress">

              <div
                className="confidence-progress-fill"
                style={{
                  width:
                    prediction.confidence || "0%",
                }}
              />

            </div>

          </div>

        </div>


        {/* =================================================
            TRANSLATION
        ================================================== */}

        <div className="result-section">

         <div className="translation-header">

  <div className="translation-title">

    <Languages size={17} />

    <p>
      Translation
    </p>

  </div>

  <select
    value={targetLanguage}
    onChange={(e) =>
      onLanguageChange(e.target.value)
    }
    className="translation-language-select"
    disabled={prediction.loading}
  >
    <option value="Hindi">Hindi</option>
    <option value="English">English</option>
    <option value="Marathi">Marathi</option>
    <option value="Bengali">Bengali</option>
    <option value="Tamil">Tamil</option>
    <option value="Telugu">Telugu</option>
    <option value="Gujarati">Gujarati</option>
  </select>

</div>


          <div className="translation-box">

            {prediction.loading ? (

              <div className="result-loading">

                <Loader2
                  size={18}
                  className="result-spin result-cyan"
                />

                <span>
                  Preparing translation...
                </span>

              </div>

            ) : prediction.translation ? (

              <p className="translation-text">
                {prediction.translation}
              </p>

            ) : (

              <p className="translation-placeholder">
                Translation will appear here after recognition.
              </p>

            )}

          </div>

        </div>


        {/* =================================================
            FEEDBACK
            Only visible after successful recognition
        ================================================== */}

        {prediction.text &&
          !prediction.loading && (

            <div className="result-feedback">

              <div className="result-feedback-content">

                <div className="result-feedback-icon">
                  <MessageSquareText size={17} />
                </div>

                <div className="result-feedback-text">

                  <p>
                    Was this recognition correct?
                  </p>

                  <span>
                    Help us improve the recognition experience.
                  </span>

                </div>

              </div>


              <button
                type="button"
                onClick={onFeedback}
                className="result-feedback-button"
              >
                Give Feedback
              </button>

            </div>

          )}


        {/* =================================================
            BOTTOM STATUS
        ================================================== */}

        <div className="result-bottom-status">

          <div className="result-bottom-left">

            <span
              className={`result-bottom-dot ${
                prediction.loading
                  ? "bottom-dot-processing"
                  : prediction.text
                  ? "bottom-dot-success"
                  : "bottom-dot-idle"
              }`}
            />

            <span>

              {prediction.loading
                ? "Indian Sign Language is being processed..."
                : prediction.text
                ? "Recognition completed successfully"
                : "Ready for recognition"}

            </span>

          </div>


          <span className="result-engine">
            Indian Sign Language Recognition Engine
          </span>

        </div>

      </div>

    </div>
  );
};

export default ResultPanel;