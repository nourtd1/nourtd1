"""Encode captured frames into the animated banner and its static fallback."""
import glob
from PIL import Image

files = sorted(glob.glob("frames/f*.png"))
frames = [Image.open(f).convert("RGB").resize((1600, 500), Image.LANCZOS) for f in files]
frames[0].save("../assets/banner.webp", "WEBP", save_all=True, append_images=frames[1:],
               duration=round(1000 / 24), loop=0, quality=82, method=6)
frames[18].save("../assets/banner.png", optimize=True)
print(f"encoded {len(frames)} frames")
