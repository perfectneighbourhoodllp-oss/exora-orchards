// Builds web-optimised hero video, poster and still frames from the source drone shot.
import { execFileSync } from "node:child_process";
import ffmpeg from "ffmpeg-static";

const src = "assets/source/drone.mp4";
const run = (args) => execFileSync(ffmpeg, ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });

run(["-i", src, "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "public/media/drone-720.mp4"]);
run(["-i", src, "-an", "-vf", "scale=854:-2", "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "public/media/drone-480.mp4"]);

const frames = { poster: 0.2, "aerial-1": 1.5, "aerial-2": 3.5, "aerial-3": 5.5, "aerial-4": 7.5 };
for (const [name, t] of Object.entries(frames)) {
  run(["-ss", String(t), "-i", src, "-frames:v", "1", "-q:v", "3", `public/images/${name}.jpg`]);
}
console.log("media ready");
