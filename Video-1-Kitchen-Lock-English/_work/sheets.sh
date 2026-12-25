FF=$($1 -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())")
for k in 0 1 2 3; do $FF -v error -y -ss $((k*15)) -t 15.5 -i "She Locked The Kitchen Every Night English.mp4" -vf "fps=2,scale=290:-2,tile=8x4" -frames:v 1 _work/a2/d$k.jpg & done; wait
