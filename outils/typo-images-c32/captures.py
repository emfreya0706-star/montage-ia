"""Extraction locale, sans échantillonnage. Python 3, ffprobe et ffmpeg."""
import argparse
import csv
import json
import subprocess
from pathlib import Path

EXTENSIONS = {'.mp4', '.mov', '.webm', '.mkv', '.m4v'}


def extract(source, target):
    target.mkdir(parents=True, exist_ok=False)
    probe = subprocess.check_output([
        'ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_frames',
        '-show_entries', 'frame=best_effort_timestamp_time', '-of', 'json', str(source)])
    frames = json.loads(probe)['frames']
    times = [float(f['best_effort_timestamp_time']) for f in frames]
    if not times or any(b <= a for a, b in zip(times, times[1:])):
        raise ValueError(f'Horodatages à inspecter sur {source.name}')
    subprocess.run([
        'ffmpeg', '-nostdin', '-n', '-v', 'error', '-xerror', '-i', str(source),
        '-map', '0:v:0', '-an', '-fps_mode', 'passthrough', '-start_number', '0',
        '-compression_level', '2', '-threads', '3', str(target / '%06d.png')], check=True)
    if len(list(target.glob('*.png'))) != len(times):
        raise ValueError('Désaccord entre ffprobe et les captures')
    with (target / 'images.csv').open('x', encoding='utf-8', newline='') as out:
        writer = csv.writer(out)
        writer.writerow(['image', 'pts_s', 'temps_relatif_s'])
        for i, t in enumerate(times):
            writer.writerow([f'{i:06d}.png', f'{t:.6f}', f'{t - times[0]:.6f}'])
    print(f'{source.name} : {len(times)} images', flush=True)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('source', type=Path, help='Un clip ou un dossier de clips')
    cli.add_argument('destination', type=Path, help='Nouveau dossier privé hors dépôt')
    args = cli.parse_args()
    root = args.source.resolve(strict=True)
    dest = args.destination.resolve()
    if any((d / '.git').exists() for d in (dest, *dest.parents)):
        cli.error('Choisir une destination hors dépôt pour les captures privées.')
    if root.is_file():
        extract(root, dest)
        return
    clips = sorted(p for p in root.rglob('*') if p.is_file() and p.suffix.lower() in EXTENSIONS)
    if not clips:
        cli.error('Aucune vidéo trouvée')
    dest.mkdir(parents=True, exist_ok=False)
    for i, clip in enumerate(clips):
        extract(clip, dest / f'{i:03d}-{clip.stem}')


if __name__ == '__main__':
    main()
