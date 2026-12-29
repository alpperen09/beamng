Run from this directory with Chrome, Node.js and FFmpeg installed.

    npm install --no-save playwright-core
    node render.cjs
    ffmpeg -framerate 24 -i frames/%d.jpg -pix_fmt yuv420p -c:v libx264 -crf 18 -movflags +faststart -y ../assets/crash.mp4

Copy frames/0.jpg to ../assets/start.jpg. The scene uses Three.js r160 under the included MIT license.
