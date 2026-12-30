// MIT, doorlessai/stickman-video-director, b-code-motion-kit.mjs (see LICENSE)
export function twoBoneIK(rootX, rootY, targetX, targetY, len1, len2, bendDir = 1) {
  let dx = targetX - rootX;
  let dy = targetY - rootY;
  let dist = Math.hypot(dx, dy);
  const minR = Math.abs(len1 - len2) + 2;
  const maxR = len1 + len2 - 2;
  if (dist < 1e-4) { dx = 1; dy = 0; dist = minR; }
  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
    dist = maxR;
  } else if (dist < minR) {
    dx = (dx / dist) * minR;
    dy = (dy / dist) * minR;
    dist = minR;
  }
  const ux = dx / dist, uy = dy / dist;
  const along = (len1 * len1 - len2 * len2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, len1 * len1 - along * along));
  const midX = rootX + along * ux - bendDir * h * uy;
  const midY = rootY + along * uy + bendDir * h * ux;
  const endX = rootX + dx;
  const endY = rootY + dy;
  const foreAngle = Math.atan2(endY - midY, endX - midX);
  return { rootX, rootY, midX, midY, endX, endY, foreAngle };
}