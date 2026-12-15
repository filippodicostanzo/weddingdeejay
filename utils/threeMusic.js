// Shared 3D props for the site's WebGL backdrops.

// Vinyl record: dark disc, groove rings, coloured label. Faces +Z.
export function makeVinylRecord(THREE, radius, labelColor) {
  const group = new THREE.Group()

  const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, radius * 0.06, 64),
      new THREE.MeshStandardMaterial({ color: 0x1c1c22, roughness: 0.25, metalness: 0.6 })
  )
  disc.rotation.x = Math.PI / 2
  group.add(disc)

  for (let r = radius * 0.36; r < radius * 0.94; r += radius * 0.09) {
    const groove = new THREE.Mesh(
        new THREE.TorusGeometry(r, radius * 0.004, 6, 96),
        new THREE.MeshBasicMaterial({ color: 0x5a5a64 })
    )
    groove.position.z = radius * 0.031
    group.add(groove)
  }

  const label = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.3, radius * 0.3, radius * 0.07, 40),
      new THREE.MeshStandardMaterial({ color: labelColor, roughness: 0.45, emissive: labelColor, emissiveIntensity: 0.25 })
  )
  label.rotation.x = Math.PI / 2
  group.add(label)

  const hole = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.035, radius * 0.035, radius * 0.08, 16),
      new THREE.MeshBasicMaterial({ color: 0x0f0d14 })
  )
  hole.rotation.x = Math.PI / 2
  group.add(hole)

  return group
}
