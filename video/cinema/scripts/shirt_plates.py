"""Cuts the Sky Linen Shirt out of the launch film into three plates: photo, cut-out and empty backdrop."""
import subprocess, sys
from pathlib import Path
import numpy as np
import scipy.ndimage as nd
from PIL import Image, ImageFilter

root = Path(__file__).resolve().parents[3]
film = root / 'public/marketing/demos/topedge-launch-v6.mp4'
out = Path(__file__).resolve().parents[1] / 'public'
tmp = Path(sys.argv[1]); tmp.mkdir(parents=True, exist_ok=True)

def frame(t):
    p = tmp / f'{t}.png'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', str(film), '-frames:v', '1', str(p)], check=True)
    return Image.open(p).convert('RGB')

first, later = frame(4.2), frame(5.0)
box = (380, 440, 960, 1080)
a, c = (np.asarray(f.crop(box)).astype(float) for f in (first, later))
c = np.roll(c, (-1, 2), (0, 1))  # aligns the two frames on the shirt body
yy, xx = np.mgrid[0:640, 0:580]
m = np.clip((175 - np.hypot(xx - 585, yy - 100)) / 12, 0, 1)[..., None]  # the cursor covers this corner at 4.2 s
im = Image.fromarray((a * (1 - m) + c * m).clip(0, 255).astype('uint8')).crop((94, 47, 556, 632))
im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 60, 2))

px = np.asarray(im).astype(float)
key = ((px[..., 2] - px[..., 0]) > -1) | (px.mean(2) < 150)  # blue linen or dark wood against warm paper
key[:34] = False
key = nd.binary_opening(key, iterations=2)
lab, n = nd.label(key)
key = lab == 1 + int(np.argmax(nd.sum(key, lab, range(1, n + 1))))
key = nd.binary_erosion(nd.binary_fill_holes(nd.binary_closing(key, iterations=6)), iterations=5)
soft = np.clip((nd.gaussian_filter(key.astype(float), 4) - 0.42) / 0.2, 0, 1)  # smooths the stair-steps out of the outline
alpha = soft * soft * (3 - 2 * soft) * 255

far = (~nd.binary_dilation(key, iterations=40)).astype(float)
far[:20] = 0
paper = np.dstack([nd.gaussian_filter(px[..., i] * far, 180) / nd.gaussian_filter(far, 180) for i in range(3)])

im.save(out / 'shirt-photo.webp', quality=92)
Image.fromarray(np.dstack([px, alpha]).clip(0, 255).astype('uint8')).save(out / 'shirt-cut.webp', quality=92)
Image.fromarray(paper.clip(0, 255).astype('uint8')).save(out / 'shirt-paper.webp', quality=92)
first.crop((828, 408, 1096, 676)).save(out / 'priya.webp', quality=92)
