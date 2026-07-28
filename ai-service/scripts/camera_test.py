import cv2

print("Starting camera...")

cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("❌ Camera could not be opened.")
    exit()

print("✅ Camera opened successfully.")

while True:
    success, frame = cap.read()

    if not success:
        print("❌ Failed to capture frame.")
        break

    cv2.imshow("Camera Test", frame)

    key = cv2.waitKey(1)

    if key == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()

print("Program Closed")