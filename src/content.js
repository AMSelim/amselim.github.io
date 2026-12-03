// The content for the page's language: English from data.js, Arabic from
// data.ar.js (which falls back to English wherever a translation is missing).
import * as en from './data.js'
import * as ar from './data.ar.js'
import { IS_AR } from './i18n.js'

const c = IS_AR ? ar : en

export const profile = c.profile
export const research = c.research
export const news = c.news
export const supervision = c.supervision
export const service = c.service
export const background = c.background
export const peek = c.peek
export const privacy = c.privacy
