#!/bin/bash
# usage: collage/build.sh cNNN   -> cNNN/final.mp4 (needs lines.json, sprites.py, scenes.js, cut/)
set -e; cd "$(dirname "$0")/.."; C=$1
[ -s $C/vo.wav ] || python3 collage/vo.py $C
[ -s $C/sp/M.json ] || python3 $C/sprites.py
python3 collage/film.py $C r; python3 collage/snd.py $C
(cd $C; ls part*.mp4 | sed "s/.*/file '&'/" > parts.txt
ffmpeg -y -loglevel error -f concat -i parts.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest final.mp4
rm -f part0*.mp4 parts.txt); ls -la $C/final.mp4
