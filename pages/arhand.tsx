import Toolbar from "../components/layout/Toolbar";
import { useEffect, useRef, useState } from "react";
import {
  GestureRecognizer,
  FilesetResolver,
  DrawingUtils,
  GestureRecognizerResult,
} from "@mediapipe/tasks-vision";
import UnityCanvas from "../components/UnityCanvas";

export default function ARHandPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gestureRecognizerRef = useRef<GestureRecognizer | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  let lastVideoTime = -1;
  const [getResult, setResult] = useState("");

  const [fingerPos, setFingerPos] = useState<{
    finger_x: string;
    finger_y: string;
  }>({
    finger_x: "0",
    finger_y: "0",
  });
  const [click, setClick] = useState(false);

  const [size, setSize] = useState<{ width: number; height: number }>({
    width: 1600,
    height: 600,
  });

  useEffect(() => {
    if (isCameraActive) {
      const initGestureRecognizer = async () => {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm",
        );

        gestureRecognizerRef.current =
          await GestureRecognizer.createFromOptions(vision, {
            baseOptions: {
              modelAssetPath:
                "https://storage.googleapis.com/mediapipe-tasks/gesture_recognizer/gesture_recognizer.task",
            },
            runningMode: "VIDEO",
            numHands: 2,
          });
        startGestureRecognition();
      };

      const startGestureRecognition = () => {
        const video = videoRef.current;
        if (!video) return;
        video.load(); // only set autoplay to video tag may not work in some cases or in some browsers????
        video.addEventListener("loadeddata", () => {
          const renderLoop = () => {
            if (
              video.currentTime !== lastVideoTime &&
              gestureRecognizerRef.current !== null
            ) {
              const gestureRecognitionResult =
                gestureRecognizerRef.current.recognizeForVideo(
                  video,
                  video.currentTime * 10, // Pass timestamp in milliseconds
                );
              processResult(gestureRecognitionResult);
              lastVideoTime = video.currentTime;
            }
            setTimeout(renderLoop, 100);
            //requestAnimationFrame(renderLoop);
          };
          renderLoop();
        });
      };

      const drawLandmarks = (landmarksArray: any[][]) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        landmarksArray.forEach((landmarks: any[]) => {
          // Draw the landmarks (21 points) left and right
          landmarks.forEach((landmark, index) => {
            let { x, y } = landmark;
            const mirroredX = 1 - x; // Flip the x coordinate
            ctx.beginPath();
            ctx.arc(
              mirroredX * canvas.width,
              y * canvas.height,
              5,
              0,
              2 * Math.PI,
            );
            ctx.fillStyle = "red";
            ctx.fill();
          });

          const connections = [
            [0, 1],
            [0, 17],
            [1, 2],
            [2, 3],
            [3, 4],
            [0, 5],
            [5, 6],
            [6, 7],
            [7, 8],
            [5, 9],
            [9, 10],
            [10, 11],
            [11, 12],
            [9, 13],
            [13, 14],
            [14, 15],
            [15, 16],
            [13, 17],
            [17, 18],
            [18, 19],
            [19, 20],
          ];

          connections.forEach(([start, end]) => {
            const startX = (1 - landmarks[start].x) * canvas.width;
            const startY = landmarks[start].y * canvas.height;
            const endX = (1 - landmarks[end].x) * canvas.width;
            const endY = landmarks[end].y * canvas.height;

            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.strokeStyle = "green";
            ctx.lineWidth = 3;
            ctx.stroke();
          });
        });
      };

      const processResult = (result: GestureRecognizerResult) => {
        setClick(false);
        if (result) {
          if (result.gestures) {
            if (result.gestures[0]) {
              if (result.gestures[0][0])
                setResult(result.gestures[0][0].categoryName);
              drawLandmarks(result.landmarks);
              for (let index = 0; index < result.handedness.length; index++) {
                if (result.handedness[index][0].categoryName === "Left") {
                  //get index finger tip landmark
                  let left: { x: number; y: number } =
                    result.landmarks[index][8];

                  setFingerPos({
                    finger_x: (1 - left.x).toFixed(8),
                    finger_y: (1 - left.y).toFixed(8),
                  });
                }
                if (result.handedness[index][0].categoryName === "Right") {
                  //get index finger tip landmark
                  let right_index: { x: number; y: number } =
                    result.landmarks[index][8];
                  let right_thumb: { x: number; y: number } =
                    result.landmarks[index][4];

                  if (
                    Math.abs(right_index.y * 1000 - right_thumb.y * 1000) < 100
                  ) {
                    setClick(true);
                  }
                }
              }
            }
          }
        }
      };

      initGestureRecognizer();
    }
  }, [isCameraActive]);

  const requestCameraPermission = async () => {
    try {
      if (!isCameraActive) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsCameraActive(true);
        }
      }
    } catch (error) {
      console.error("Error accessing webcam:", error);
    }
  };

  return (
    <>
      <Toolbar heading="AR Hand">
        <button onClick={requestCameraPermission}>Enable Camera</button>
      </Toolbar>

      <div style={{ marginTop: 6, width: "100%", height: "75vh" }}>
        <h1>Gesture Recognition Result : {getResult}</h1>
        <canvas
          ref={canvasRef}
          width={size.width}
          height={size.height}
          style={{ position: "absolute", zIndex: 2 }}
        ></canvas>
        <UnityCanvas
          width={size.width}
          height={size.height}
          click={click}
          finger_x={fingerPos.finger_x}
          finger_y={fingerPos.finger_y}
        ></UnityCanvas>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            position: "absolute",
            marginTop: "700px",
            width: 1,
            height: 1,
            zIndex: 2,
          }}
        />
      </div>
    </>
  );
}
