#!/bin/bash
# usage: seg.sh caseDir totalFrames
cd "$(dirname "$0")"; D=$1; N=$2; mkdir -p $D/seg; rm -f $D/seg/*; i=0; pids=()
for ((f=0; f<N; f+=300)); do e=$((f+300)); [ $e -gt $N ] && e=$N; node render.mjs $D seg $f $e $D/seg/s_$(printf %02d $i).mp4 & pids+=($!); i=$((i+1)); if [ ${#pids[@]} -ge 2 ]; then wait ${pids[0]}; pids=("${pids[@]:1}"); fi; done
wait; (for f in $D/seg/s_*.mp4; do echo "file '$PWD/$f'"; done) > $D/seg/list.txt; ffmpeg -v error -y -f concat -safe 0 -i $D/seg/list.txt -c copy $D/video.mp4 && echo DONE > $D/seg/done
