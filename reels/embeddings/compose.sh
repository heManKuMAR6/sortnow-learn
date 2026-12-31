#!/usr/bin/env bash
# Voice-first mix: voice in front, music as a floor (low, and side-chain ducked under every word), sound effects in between.
# Usage: ./compose.sh <framesdir> <out.mp4>
set -e
FR=$1; OUT=$2
ffmpeg -y -loglevel error -framerate 30 -i "$FR/f%05d.jpg" -i voice-edit.wav -i music.wav -i sfx.wav -filter_complex \
 "[1:a]aformat=channel_layouts=stereo,apad,asplit=3[vo][key][key2];\
  [2:a]volume=0.32[m];[m][key]sidechaincompress=threshold=0.006:ratio=12:attack=10:release=450:makeup=1[md];\
  [3:a]volume=0.55[sx];[sx][key2]sidechaincompress=threshold=0.03:ratio=3:attack=10:release=250[sd];\
  [md][sd][vo]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[a]" \
 -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT" 2>&1 
