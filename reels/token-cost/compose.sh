#!/usr/bin/env bash
# Mixes frames + music + sound effects (+ the voiceover, when it exists) into the final MP4.
# Usage: ./compose.sh <framesdir> <out.mp4> [voice.wav]
# With a voice track the music is side-chain ducked under it and sits lower overall.
set -e
FR=$1; OUT=$2; VO=$3
if [ -n "$VO" ]; then
  ffmpeg -y -loglevel error -framerate 30 -i "$FR/f%05d.jpg" -i music.wav -i sfx.wav -i "$VO" -filter_complex \
   "[3:a]aformat=channel_layouts=stereo,asplit=2[vo][key];[1:a]volume=0.32[m];[m][key]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=350[md];[2:a]volume=0.8[s];[md][s][vo]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]" \
   -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT"
else
  ffmpeg -y -loglevel error -framerate 30 -i "$FR/f%05d.jpg" -i music.wav -i sfx.wav -filter_complex \
   "[1:a]volume=0.5[m];[m][2:a]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]" \
   -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT"
fi
