import {
  BufferGeometry, DataTexture, EquirectangularReflectionMapping, Float32BufferAttribute, FloatType,
  LinearFilter, LinearSRGBColorSpace, RGBAFormat, Vector3,
} from 'three'

export function createSerumGeometry(compact: boolean) {
  const segments = compact ? 72 : 136
  const sides = compact ? 24 : 48
  const stride = sides + 1
  const shape = (phase: number) => {
    const positions: number[] = []
    for (let ring = 0; ring <= segments; ring++) {
      const t = ring / segments * Math.PI * 2
      const x = Math.cos(t)
      const y = Math.sin(t)
      const sweep = 1 + .21 * Math.cos(3 * t + phase) + .11 * Math.sin(2 * t - phase)
      const tube = .41 + .18 * Math.sin(2 * t + .7 + phase) ** 2 + .12 * Math.cos(3 * t - phase)
      for (let side = 0; side <= sides; side++) {
        const u = side / sides * Math.PI * 2
        const torsion = u + .55 * Math.sin(t * 2 + phase) + t
        const relief = 1 + .12 * Math.cos(u * 3 + t * 5 + phase)
        const radius = tube * relief
        const cross = radius * Math.cos(torsion)
        positions.push(
          (1.30 * sweep + cross) * x + .19 * Math.sin(2 * t + phase),
          (1.58 * sweep + cross) * y - .11 * x + .11 * Math.sin(t + phase),
          .51 * Math.sin(2 * t + phase) + .20 * Math.cos(3 * t) + radius * Math.sin(torsion) * (1.02 + .26 * Math.cos(t + phase)),
        )
      }
    }
    const geometry = new BufferGeometry()
    const indices = []
    for (let ring = 0; ring < segments; ring++) {
      for (let side = 0; side < sides; side++) {
        const a = ring * stride + side
        const b = a + stride
        indices.push(a, b, a + 1, b, b + 1, a + 1)
      }
    }
    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()

    const normals = geometry.getAttribute('normal')
    const normal = new Vector3()
    const smoothSeam = (first: number, last: number) => {
      normal.set(normals.getX(first) + normals.getX(last), normals.getY(first) + normals.getY(last), normals.getZ(first) + normals.getZ(last)).normalize()
      normals.setXYZ(first, normal.x, normal.y, normal.z)
      normals.setXYZ(last, normal.x, normal.y, normal.z)
    }
    for (let ring = 0; ring <= segments; ring++) smoothSeam(ring * stride, ring * stride + sides)
    for (let side = 0; side <= sides; side++) smoothSeam(side, segments * stride + side)
    return geometry
  }

  const base = shape(.15)
  const fold = shape(1.48)
  const bloom = shape(2.85)
  base.morphAttributes.position = [fold.getAttribute('position'), bloom.getAttribute('position')]
  base.morphAttributes.normal = [fold.getAttribute('normal'), bloom.getAttribute('normal')]
  fold.dispose()
  bloom.dispose()
  base.computeBoundingSphere()
  return base
}

export function createStudioReflection(compact: boolean) {
  const width = compact ? 256 : 384
  const height = width / 2
  const data = new Float32Array(width * height * 4)
  const lights = [
    { x: .20, y: .61, rx: .125, ry: .18, color: [3.7, 4.1, 5.2] },
    { x: .55, y: .41, rx: .042, ry: .30, color: [4.1, 3.8, 5.4] },
    { x: .70, y: .64, rx: .080, ry: .14, color: [2.4, .77, 1.65] },
    { x: .92, y: .45, rx: .055, ry: .17, color: [.85, 1.19, 3.0] },
    { x: .32, y: .17, rx: .245, ry: .060, color: [1.32, .94, 1.65] },
  ]
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4
      data[index] = .105
      data[index + 1] = .078
      data[index + 2] = .185
      data[index + 3] = 1
      for (const light of lights) {
        const offset = Math.abs(x / width - light.x)
        const dx = Math.min(offset, 1 - offset) / light.rx
        const dy = (y / height - light.y) / light.ry
        const weight = Math.exp(-(dx ** 4 + dy ** 4) * 2)
        for (let channel = 0; channel < 3; channel++) data[index + channel] += weight * light.color[channel]
      }
    }
  }
  const texture = new DataTexture(data, width, height, RGBAFormat, FloatType)
  texture.mapping = EquirectangularReflectionMapping
  texture.colorSpace = LinearSRGBColorSpace
  texture.minFilter = LinearFilter
  texture.magFilter = LinearFilter
  texture.needsUpdate = true
  return texture
}
