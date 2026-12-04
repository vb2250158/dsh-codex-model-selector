/** Shared chooser for independent settings; catalogs and recents keep their existing owners. */
import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { ComponentType } from 'react'
import type { ModelBrandProps, ModelPickerService, CatalogPickerProps, IndependentPickerProps } from './model-picker-types.js'
import type { ModelDirectoryState } from '@deepseek-ai/dsh-client-ui-model-selection/client'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots'
import { SettingsModelPicker } from './SettingsModelPicker.tsx'
import type { RecentModels } from './recent-models.ts'
import type { RecentText } from './recent-locales.ts'

interface PickerContext {
  locale: { bind(ns: 'model'): PropsLocale<'model'>['t'] }
  modelDirectories: { directoryFor(id: string): {
    store: { subscribe(listener: () => void): () => void; getSnapshot(): ModelDirectoryState }
    load(): Promise<unknown>
  } }
}

/** Create the public picker face with the selector's shared recent-model store. */
export function createModelPickerService(ctx: PickerContext, recents: RecentModels, recentText: RecentText) {
  const t = ctx.locale.bind('model')
  const brands = createSnapshotStore<{ component: ComponentType<ModelBrandProps> | null }>({ component: null })
  function View({ sessionId, current, locked, select, onOpenChange, full = false }: IndependentPickerProps & { full?: boolean }) {
    const directory = useMemo(() => ctx.modelDirectories.directoryFor(sessionId), [sessionId])
    const state = useSyncExternalStore(listener => directory.store.subscribe(listener), () => directory.store.getSnapshot())
    useEffect(() => { void directory.load().catch(() => { /* The directory exposes the catalog failure. */ }) }, [directory])
    return <SettingsModelPicker groups={state.groups} current={current} locked={locked} select={select}
      recents={recents} recentText={recentText} t={t} brands={brands} pickerOnly={!full} dialog={!full} onOpenChange={onOpenChange} status={state.status === 'loading' ? 'loading' : state.error ? 'error' : 'ready'}
      error={state.error} failures={state.failures} load={() => { void directory.load().catch(() => {}) }} />
  }
  function Picker(props: IndependentPickerProps) { return <View {...props} /> }
  function Control(props: IndependentPickerProps) { return <View {...props} full /> }
  function CatalogPicker({ showEffort, ...props }: CatalogPickerProps) {
    return <SettingsModelPicker {...props} recents={recents} recentText={recentText} t={t} brands={brands} pickerOnly={!showEffort} />
  }
  const service: ModelPickerService = {
    Picker, Control, CatalogPicker,
    registerBrand(component) {
      const registration = { component }
      brands.set(registration)
      return () => { if (brands.getSnapshot() === registration) brands.set({ component: null }) }
    },
  }
  return { ...service, brands }
}
