import type { ComponentType } from 'react'
import antigravity from './provider-logos/antigravity-color.svg'
import copilot from './provider-logos/copilot-color.svg'
import deepseek from './provider-logos/deepseek-color.svg'
import gemini from './provider-logos/gemini-color.svg'
import grok from './provider-logos/grok.svg'
import minimax from './provider-logos/minimax-color.svg'
import openai from './provider-logos/openai.svg'
import opencode from './provider-logos/opencode.svg'
import openrouter from './provider-logos/openrouter-color.svg'
import qoder from './provider-logos/qoder-color.svg'
import siliconflow from './provider-logos/siliconcloud-color.svg'
import workbuddy from './provider-logos/workbuddy-color.svg'
import css from './ModelSelect.module.css'
import type { ModelBrandProps } from './model-picker-types.js'

const logos = new Map([
  ['codex', openai],
  ['deepseek-account', deepseek],
  ['deepseek-official', deepseek],
  ['grok', grok],
  ['local-antigravity', antigravity],
  ['local-codex-cli', openai],
  ['local-copilot-cli', copilot],
  ['local-gemini-cli', gemini],
  ['local-grok-cli', grok],
  ['local-opencode', opencode],
  ['minimax-api', minimax],
  ['openai', openai],
  ['opencode-go', opencode],
  ['openrouter', openrouter],
  ['qoder', qoder],
  ['qoder-global', qoder],
  ['siliconflow', siliconflow],
  ['workbuddy', workbuddy],
  ['workbuddy-global', workbuddy],
])

const monochrome = new Set([grok, openai, opencode])

/** Render a decorative route mark. Companion artwork takes priority over the bundled logos. */
export function ModelBrand({ override: Override, ...props }: ModelBrandProps & { override: ComponentType<ModelBrandProps> | null }) {
  const logo = logos.get(props.provider)
  if (Override === null && logo === undefined) return null
  return (
    <span className={css.brand} aria-hidden="true" data-model-brand={props.provider}>
      {Override !== null ? <Override {...props} /> : logo !== undefined && (
        monochrome.has(logo)
          ? <span className={css.brandMask} style={{ width: props.size, height: props.size, maskImage: `url("${logo.replaceAll('"', '%22')}")` }} />
          : <img src={logo} alt="" width={props.size} height={props.size} />
      )}
    </span>
  )
}
