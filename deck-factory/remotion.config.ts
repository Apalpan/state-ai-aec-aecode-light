import { Config } from '@remotion/cli/config'

/**
 * Configuración de render GEN+ Deck Factory.
 * Calidad primero: H.264 alto, PNG con transparencia para stills.
 */
Config.setVideoImageFormat('jpeg')
Config.setOverwriteOutput(true)
Config.setConcurrency(null) // auto según CPU
Config.setChromiumOpenGlRenderer('angle')
