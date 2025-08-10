let lastX, lastY;

const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const hands = new Hands({
  locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});
hands.setOptions({
  maxNumHands: 1,
  modelComplexity: 1,
  minDetectionConfidence: 0.5,
  minTrackingConfidence: 0.5
});
hands.onResults(onResults);

function onResults(results) {
  const width = video.videoWidth;
  const height = video.videoHeight;
  if (width === 0 || height === 0) return;
  canvas.width = width;
  canvas.height = height;

  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    const index = results.multiHandLandmarks[0][8];
    const x = index.x * width;
    const y = index.y * height;
    if (lastX !== undefined && lastY !== undefined) {
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.strokeStyle = 'red';
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    lastX = x;
    lastY = y;
  } else {
    lastX = undefined;
    lastY = undefined;
  }
}

const camera = new Camera(video, {
  onFrame: async () => {
    await hands.send({ image: video });
  },
  width: 640,
  height: 480
});
camera.start();
