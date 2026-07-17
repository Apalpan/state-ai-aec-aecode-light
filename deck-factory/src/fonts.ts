/**
 * Carga de fuentes GEN+ AUTO-HOSPEDADAS para render 100% determinista.
 * -------------------------------------------------------------------
 * Usamos @remotion/fonts con archivos woff2 locales (public/fonts/) en vez de
 * Google Fonts remoto. Ventajas:
 *   · el render MP4/stills funciona offline y sin depender de fonts.gstatic
 *   · sin parpadeo de fuente (FOUT); frames idénticos en cada corrida
 *   · no falla si la red/proxy bloquea el CDN de fuentes
 *
 * Son fuentes variables (un woff2 cubre todo el rango de pesos).
 * Fallback defensivo: si algo fallara, el render continúa con fuentes de sistema.
 */
import { loadFont } from '@remotion/fonts'
import { staticFile } from 'remotion'

let started = false

export function loadGenPlusFonts(): void {
  if (started) return
  started = true

  const load = (family: string, file: string) =>
    loadFont({
      family,
      url: staticFile(`fonts/${file}`),
      weight: '400 700', // rango del axis de peso (fuente variable)
    }).catch(() => {
      // Nunca romper el render por una fuente: se cae a fallback de sistema.
    })

  load('Space Grotesk', 'space-grotesk.woff2')
  load('Plus Jakarta Sans', 'plus-jakarta-sans.woff2')
  load('JetBrains Mono', 'jetbrains-mono.woff2')
}
