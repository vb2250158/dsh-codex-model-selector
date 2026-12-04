/** Public components supplied by the modelPickers client service. */
import type { ComponentType } from 'react'
import type { ModelCatalog, ModelSelection } from '@deepseek-ai/dsh-api-remotes/client'
import type { ModelDirectoryState } from '@deepseek-ai/dsh-client-ui-model-selection/client'

/** Independent selection never invokes the session model mutation. Return false when saving fails. */
export interface IndependentPickerProps {
  onOpenChange?: (open: boolean) => void
  sessionId: string
  current: ModelSelection | null
  locked: boolean
  select: (selection: ModelSelection) => void | boolean | Promise<void | boolean>
}

/** Caller-owned catalog and selection, with shared search, provider groups, locale and recent models. */
export interface CatalogPickerProps extends Omit<IndependentPickerProps, 'sessionId'> {
  groups: ModelCatalog['groups']
  label?: string
  showEffort?: boolean
  manage?: { label: string; open: () => void }
  status?: ModelDirectoryState['status']
  error?: string | null
  failures?: ModelDirectoryState['failures']
  /** Called on open and retry; publish refreshed catalog/error through the props. */
  load: () => void
}

/** A visual mark resolved from provider metadata, or model metadata when present. */
export interface ModelBrandProps {
  provider: string
  providerName: string
  model?: string
  name?: string
  size: number
}

/** Independent pickers delegate selection to the caller. */
export interface ModelPickerService {
  Picker: ComponentType<IndependentPickerProps>
  Control: ComponentType<IndependentPickerProps>
  CatalogPicker: ComponentType<CatalogPickerProps>
  registerBrand: (component: ComponentType<ModelBrandProps>) => () => void
}

declare module '@deepseek-ai/cordis' {
  interface Context {
    modelPickers: ModelPickerService
  }
}
