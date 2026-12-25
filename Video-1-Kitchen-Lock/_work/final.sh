set -e
PY=$1; SK=$2; T="She Locked The Kitchen Every Night"
CONC=10 $PY $SK/code_video.py render 2>&1 | tail -3
FF=$($PY -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())")
$FF -v error -y -i "$T.mp4" -vf "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -preset medium -crf 15 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -c:a copy -movflags +faststart -metadata title="$T" _work/bt709.mp4
mv _work/bt709.mp4 "$T.mp4"
bash _work/sheets.sh $PY &
$PY $SK/audit.py > _work/audit.txt & $PY _work/loud.py > _work/loud.txt & $PY _work/bed.py > _work/bed.txt & wait
cat _work/audit.txt _work/loud.txt _work/bed.txt; $FF -hide_banner -i "$T.mp4" 2>&1 | grep Video; ls -la *.mp4
