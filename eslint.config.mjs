import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const config = [
  ...nextVitals, ...nextTs,
  { ignores: ['.next/**', '.asset-work/**', '.playwright-cli/**', 'next-env.d.ts', 'out/**', 'node_modules/**'] },
]
export default config

