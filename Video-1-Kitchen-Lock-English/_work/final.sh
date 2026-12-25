set -e
PY=$1; SK=$2
CONC=10 $PY $SK/code_video.py render 2>&1 | tail -3
bash _work/finish.sh $PY $SK
