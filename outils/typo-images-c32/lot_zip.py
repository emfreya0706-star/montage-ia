"""Décoder les vidéos d'une archive accessible sans publier ni ouvrir ses autres fichiers."""
import argparse
import json
import shutil
import tempfile
import zipfile
from pathlib import Path

from captures import EXTENSIONS, extract


def batch(archive, dest, match):
    if any((p / '.git').exists() for p in (dest, *dest.parents)):
        raise ValueError('Destination privée requise hors dépôt')
    with zipfile.ZipFile(archive) as z:
        clips = [info for info in z.infolist() if not info.is_dir()
                 and Path(info.filename).suffix.lower() in EXTENSIONS
                 and '__MACOSX/' not in info.filename and not Path(info.filename).name.startswith('._')
                 and match.casefold() in info.filename.casefold()]
        if not clips:
            raise ValueError('Aucune vidéo trouvée pour cette sélection')
        dest.mkdir(parents=True, exist_ok=False)
        index = {}
        for i, info in enumerate(clips):
            # Le nom dans le ZIP est un libellé. Ne jamais l'employer comme chemin.
            ref = f'clip-{i:03d}'
            index[ref] = info.filename
            with tempfile.TemporaryDirectory(dir=dest) as temp:
                src = Path(temp) / (ref + Path(info.filename).suffix.lower())
                if info.file_size > shutil.disk_usage(temp).free:
                    raise OSError('Espace insuffisant pour le clip')
                with z.open(info) as inp, src.open('xb') as out:
                    shutil.copyfileobj(inp, out, 1024 * 1024)
                extract(src, dest / ref)
            (dest / 'ordre.json').write_text(json.dumps(index, indent=2), encoding='utf-8')


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('archive', type=Path)
    cli.add_argument('destination', type=Path)
    cli.add_argument('--filtre', default='', help='Partie du chemin dans le ZIP')
    args = cli.parse_args()
    batch(args.archive, args.destination.resolve(), args.filtre)
