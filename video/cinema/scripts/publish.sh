#!/bin/sh
# Frames to the site's encodes: scripts/publish.sh <name> <wideFrames> <tallFrames> <posterSecond>
set -e
name=$1
out="$(cd "$(dirname "$0")/../../.." && pwd)/public/marketing/feature-clips/home"
poster=$(printf '%04d' "$(echo "$4 * 30 / 1" | bc)")
enc() { # frames, size, crf, file
  ffmpeg -v error -y -framerate 30 -i "$1/%04d.png" -vf "scale=$2:flags=lanczos:out_color_matrix=bt709:out_range=tv" \
    -c:v libx264 -preset veryslow -tune film -crf "$3" -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
    -movflags +faststart "$out/$4"
}
enc "$2" 1600:900 22 "$1.mp4"
enc "$3" 720:900 24 "$1-mobile.mp4"
for v in "$2 1600:900 $1-poster" "$3 720:900 $1-mobile-poster"; do
  set -- $v
  ffmpeg -v error -y -i "$1/$poster.png" -vf "scale=$2:flags=lanczos" -q:v 3 "$out/$3.jpg"
done
ls -la "$out/$name"*
