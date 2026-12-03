#!/bin/bash
# usage: mux.sh caseDir out.mp4  (expects video.mp4 voice.mp3 music.wav sfx.wav)
cd $1; DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 video.mp4)
ffmpeg -v error -y -i video.mp4 -i voice.mp3 -i music.wav -i sfx.wav -filter_complex "[1:a]aresample=44100,volume=1.9,apad=whole_dur=$DUR,asplit[v][vk];[2:a]volume=0.11[m];[3:a]acompressor=threshold=0.03:ratio=6:attack=2:release=150:makeup=4,volume=1.2[s0];[s0][vk]sidechaincompress=threshold=0.05:ratio=2:attack=10:release=250[s];[v][m][s]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.93,loudnorm=I=-15:TP=-1.5:LRA=11[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest $2.tmp.mp4 && mv $2.tmp.mp4 $2
