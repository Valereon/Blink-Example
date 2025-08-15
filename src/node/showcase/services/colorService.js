// Utility to generate harmonious color palettes
function hsl(h, s, l) {
  return `hsl(${h} ${s}% ${l}%)`;
}

function rotateHue(base, deg) {
  return (base + deg + 360) % 360;
}

function palette(seedHue = 210) {
  const primary = seedHue;
  const accent = rotateHue(seedHue, 140);
  const warn = rotateHue(seedHue, -40);
  const neutral = 210;
  return {
    primary: hsl(primary, 70, 50),
    primaryLight: hsl(primary, 70, 65),
    primaryDark: hsl(primary, 70, 35),
    accent: hsl(accent, 70, 50),
    warn: hsl(warn, 70, 50),
    neutral: hsl(neutral, 10, 40)
  };
}

module.exports = { palette };
