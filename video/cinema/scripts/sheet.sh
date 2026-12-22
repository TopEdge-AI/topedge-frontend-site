#!/bin/sh
# Contact sheet of a folder of stills: scripts/sheet.sh <dir> <columns> <thumb width> <out>
n=$(ls "$1"/*.png | wc -l); r=$(( (n + $2 - 1) / $2 ))
ffmpeg -v error -y -pattern_type glob -i "$1/*.png" -vf "scale=$3:-1,tile=$2x$r:padding=6" -frames:v 1 "$4"
