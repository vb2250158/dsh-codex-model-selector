/**
 * ModelSelect: the composer's named model seat (`conversation.input.model`).
 * A compact model card exposes adapter-owned effort stops on a slider.
 * The model and effort captions open their complete selection lists.
 * Data and submission ride the SAME per-session ModelDirectory as the
 * /model popup; exact-model reasoning metadata and the selected effort come
 * from the Host rather than a client-owned vocabulary. A rejected selection
 * announces through the shared transient Toast anchored to the composer
 * card; the in-menu strip with Retry remains the catalog-load surface.
 */
import {
  useDeferredValue, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore,
  type KeyboardEvent, type FocusEvent, type CSSProperties, type ComponentType,
} from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'
import { autoUpdate, computePosition, offset, shift } from '@floating-ui/dom'
import type { ModelReasoningEffort, ModelSelection } from '@deepseek-ai/dsh-api-remotes/client'
import {
  IconCheckOutlineRegular, IconChevronDownOutlineRegular, IconChevronRightOutlineRegular,
  IconWarningOutlineRegular, Toast, MenuSurface, Modal, Input,
} from '@deepseek-ai/dsh-client-ui-primitives'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots'
import type { ModelSelectInjected } from '@deepseek-ai/dsh-client-ui-model-selection/client'
import css from './ModelSelect.module.css'
import { routeKey, type RecentModels, type RecentState } from './recent-models.ts'
import { recentLocales, type RecentText } from './recent-locales.ts'
import { ModelBrand } from './ModelBrand.js'
import type { ModelBrandProps } from './model-picker-types.js'
const EMPTY_RECENTS: RecentState = { routes: [], loading: false, unavailable: false }
const noSubscribe = () => () => {}
const emptyRecents = () => EMPTY_RECENTS
const EMPTY_BRAND = { component: null }
const noBrand = () => EMPTY_BRAND

/** The active brand component is supplied by an optional plugin. */
export interface ModelBrandSource {
  subscribe(listener: () => void): () => void
  getSnapshot(): { component: ComponentType<ModelBrandProps> | null }
}

/** Which pane the dropdown shows: the two-row root or one drilled-in list. */
type Pane = 'root' | 'model' | 'all'

/** One dynamic effort row; undefined means preserve the provider default. */
interface EffortChoice {
  key: string
  effort: string | undefined
  label: string
}

/**
 * Render the composer model seat.
 * @param props - owner share (locked) + injected face (shared directory
 * store/verbs) + the standard locale seat.
 * @returns the trigger and, while open, the two-level menu.
 */
export function ModelSelect(
  { locked, available, directory, load, select, t, loadSpeed, setSpeed, pickerOnly = false, embedded = false, dialog = false, onOpenChange, recents, brands, label, manage, saving = false, independent = false, recentText = key => recentLocales.zh[key] }:
  ModelSelectInjected & { locked: boolean; pickerOnly?: boolean; embedded?: boolean; dialog?: boolean; onOpenChange?: (open: boolean) => void; recents?: RecentModels; brands?: ModelBrandSource; label?: string; manage?: { label: string; open: () => void }; saving?: boolean; independent?: boolean; recentText?: RecentText; loadSpeed?: () => Promise<{ visible: boolean; tier: string }>; setSpeed?: (tier: string) => Promise<boolean> } & PropsLocale<'model'>,
) {
  const { component: Brand } = useSyncExternalStore(brands?.subscribe ?? noSubscribe, brands?.getSnapshot ?? noBrand)
  const recentState = useSyncExternalStore(recents?.subscribe ?? noSubscribe, recents?.getSnapshot ?? emptyRecents)
  const state = useSyncExternalStore(
    fn => directory.subscribe(fn),
    () => directory.getSnapshot(),
  )
  const [open, setOpen] = useState(false)
  const [menuSide, setMenuSide] = useState<'above' | 'below'>('above')
  const [menuHeight, setMenuHeight] = useState(360)
  useEffect(() => { onOpenChange?.(open) }, [open, onOpenChange])
  const dragging = useRef(false)
  const [effortDraft, setEffortDraft] = useState<number | null>(null)
  const [pane, setPane] = useState<Pane>('root')
  const [searchQuery, setSearchQuery] = useState('')
  // undefined follows the current route. null selects the dialog's frequent models.
  const [browsedProvider, setBrowsedProvider] = useState<string | null>()
  const [speed, updateSpeed] = useState<{ visible: boolean; tier: string } | null>(null)
  const [speedBusy, setSpeedBusy] = useState(false)
  const speedRef = useRef(loadSpeed)
  speedRef.current = loadSpeed
  useEffect(() => {
    if (speedRef.current === undefined) return
    let cancelled = false
    updateSpeed(null)
    void speedRef.current().then(value => { if (!cancelled) updateSpeed(value) }, () => { if (!cancelled) updateSpeed(null) })
    return () => { cancelled = true }
  }, [open, state.current?.provider, state.current?.model])
  // The in-menu error strip serves catalog loads (its Retry re-runs the
  // load); a rejected SELECTION announces through the transient toast
  // instead, so the strip renders only while the latest failure-capable
  // action was a load.
  const lastActionRef = useRef<'load' | 'select'>('load')
  const [toast, setToast] = useState<{ seq: number; text: string } | null>(null)
  const toastSeq = useRef(0)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const floating = !dialog && !embedded
  const [position, setPosition] = useState<CSSProperties | null>(null)
  useLayoutEffect(() => {
    const anchor = triggerRef.current, panel = menuRef.current
    if (!available || !open || !floating || !anchor || !panel) { setPosition(null); return }
    let active = true, revision = 0
    const update = (): void => {
      const rect = anchor.getBoundingClientRect()
      const above = rect.top - 24, below = window.innerHeight - rect.bottom - 24
      const side = below > above ? 'below' : 'above'
      setMenuSide(side)
      setMenuHeight(Math.max(0, Math.min(360, Math.max(above, below))))
      const request = ++revision
      void computePosition(anchor, panel, { strategy: 'fixed', placement: side === 'above' ? 'top-end' : 'bottom-end',
        middleware: [offset(8), shift({ padding: 16, crossAxis: true })],
      }).then(({ x, y }) => { if (active && request === revision) setPosition({ left: x, top: y }) })
    }
    const cleanup = autoUpdate(anchor, panel, update, {
      elementResize: typeof ResizeObserver !== 'undefined', layoutShift: typeof IntersectionObserver !== 'undefined', animationFrame: false,
    })
    return () => { active = false; cleanup() }
  }, [open, floating, available])
  const modelSearchRef = useRef<HTMLInputElement | null>(null)
  const providerListRef = useRef<HTMLDivElement | null>(null)
  const modelListRef = useRef<HTMLElement | null>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()

  const choices = useMemo(() => state.groups.flatMap(group =>
    group.models.map(model => ({
      group,
      model,
      selection: {
        provider: group.id,
        model: model.id,
        ...model.reasoning?.defaultEffort === undefined
          ? {}
          : { reasoningEffort: model.reasoning.defaultEffort },
      } satisfies ModelSelection,
    }))), [state.groups])
  const selectedIndex = state.current === null
    ? -1
    : choices.findIndex(c => c.selection.provider === state.current?.provider && c.selection.model === state.current.model)
  const currentChoice = choices[selectedIndex]
  const recentChoices = useMemo(() => {
    const catalog = new Map(choices.map(choice => [routeKey(choice.selection), choice]))
    return recentState.routes.flatMap(route => { const choice = catalog.get(routeKey(route)); return choice ? [choice] : [] }).slice(0, 6)
  }, [choices, recentState.routes])
  const deferredSearchQuery = useDeferredValue(searchQuery.trim().toLocaleLowerCase())
  const filteredGroups = useMemo(() => {
    if (deferredSearchQuery === '') return state.groups
    return state.groups.flatMap(group => {
      const providerMatches = `${group.id} ${group.name}`.toLocaleLowerCase().includes(deferredSearchQuery)
      const models = providerMatches
        ? group.models
        : group.models.filter(model => `${model.id} ${model.name}`.toLocaleLowerCase().includes(deferredSearchQuery))
      return models.length === 0 ? [] : [{ ...group, models }]
    })
  }, [deferredSearchQuery, state.groups])
  const catalogOpen = pane === 'all' || pane === 'model' && recents === undefined
  const hasFrequentGroup = dialog && deferredSearchQuery === '' && recentChoices.length > 0
  const showFrequentGroup = hasFrequentGroup && browsedProvider == null
  const activeGroup = filteredGroups.find(group => group.id === (browsedProvider ?? state.current?.provider))
    ?? filteredGroups[0]
  const reasoning = currentChoice?.model.reasoning
  const effectiveEffort = state.current?.reasoningEffort ?? reasoning?.defaultEffort
  const effortLabel = reasoning === undefined
    ? undefined
    : effectiveEffort === undefined
      ? t('effort.providerDefault')
      : reasoning.efforts.find(level => level.id === effectiveEffort)?.name ?? effectiveEffort
  const effortChoices = useMemo<readonly EffortChoice[]>(() => reasoning === undefined
    ? []
    : [
      ...reasoning.defaultEffort === undefined
        ? [{ key: 'provider-default', effort: undefined, label: t('effort.providerDefault') }]
        : [],
      ...reasoning.efforts.map((effort: ModelReasoningEffort) => ({
        key: `effort:${effort.id}`,
        effort: effort.id,
        label: effort.name,
      })),
    ], [reasoning, t])
  const busy = saving || state.status === 'selecting'
  const effortIndex = Math.max(0, effortChoices.findIndex(choice => choice.effort === effectiveEffort))
  const previewEffortLabel = effortDraft === null ? effortLabel : effortChoices[effortDraft]?.label

  const reload = (): void => {
    lastActionRef.current = 'load'
    load()
  }

  useLayoutEffect(() => {
    if (!available || !open || dialog) return
    const closeOutside = (event: MouseEvent): void => {
      if (!rootRef.current?.contains(event.target as Node) && !menuRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const place = (): void => {
      const rect = triggerRef.current?.getBoundingClientRect()
      if (!rect) return
      const above = rect.top - 24
      const below = window.innerHeight - rect.bottom - 24
      setMenuSide(below > above ? 'below' : 'above')
      setMenuHeight(Math.max(0, Math.min(360, Math.max(above, below))))
    }
    if (!floating) {
      place()
      window.addEventListener('resize', place)
      window.addEventListener('scroll', place, true)
    }
    document.addEventListener('mousedown', closeOutside)
    return () => { document.removeEventListener('mousedown', closeOutside); window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true) }
  }, [open, dialog, floating, available])

  const positioned = !floating || position !== null
  useEffect(() => {
    if (!positioned) return
    if (open && (pane === 'model' || pane === 'all')) modelSearchRef.current?.focus()
    if (open && !dialog && (pane === 'root' || pane === 'model' && recents !== undefined)) itemRefs.current[0]?.focus()
  }, [open, pane, positioned])

  useLayoutEffect(() => {
    if (open && catalogOpen) providerListRef.current
      ?.querySelector('[aria-current="true"]')?.scrollIntoView?.({ block: 'nearest' })
  }, [open, catalogOpen, activeGroup?.id, showFrequentGroup])

  if (!available) return null

  const show = (): void => {
    setPane(dialog ? 'all' : pickerOnly ? 'model' : 'root')
    setSearchQuery('')
    setBrowsedProvider(undefined)
    setOpen(true)
    reload()
    void recents?.refresh()
  }

  const close = (restoreFocus = false): void => {
    setOpen(false)
    setPane('root')
    if (restoreFocus) queueMicrotask(() => { triggerRef.current?.focus() })
  }

  const moveFocus = (offset: number, list?: HTMLElement): void => {
    const items = (list ? Array.from(list.querySelectorAll('button')) : itemRefs.current)
      .filter(item => item !== null && !item.disabled)
    if (items.length === 0) return
    const active = items.findIndex(item => item === document.activeElement)
    const next = (Math.max(active, 0) + offset + items.length) % items.length
    items[next]?.focus()
  }

  const onRootKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (dialog && open && event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(true); return }
    if (event.target === modelSearchRef.current) {
      if (event.key === 'ArrowDown' && providerListRef.current) {
        event.preventDefault()
        providerListRef.current.querySelector<HTMLButtonElement>('[aria-current="true"]')?.focus()
      }
      if (event.key === 'Escape') {
        event.preventDefault()
        if (pane === 'all') setPane('model')
        else if (pickerOnly) close(true)
        else setPane('root')
      }
      return
    }
    if (event.key === 'Escape' && open) {
      event.preventDefault()
      // Escape backs out of a drilled pane first, then closes.
      if (pane === 'all') setPane('model')
      else if (pane !== 'root' && !pickerOnly) setPane('root')
      else close(true)
      return
    }
    if (!open) return
    if ((event.target as HTMLElement).tagName === 'INPUT') return
    const providerList = providerListRef.current
    const modelList = modelListRef.current
    const inProviders = providerList?.contains(event.target as Node)
    const inModels = modelList?.contains(event.target as Node)
    if (event.key === 'ArrowRight' && inProviders) {
      event.preventDefault()
      const model = modelList?.querySelector<HTMLButtonElement>('button[aria-checked="true"]:enabled')
        ?? modelList?.querySelector<HTMLButtonElement>('button:enabled')
      model?.focus()
      return
    }
    if (event.key === 'ArrowLeft' && inModels) {
      event.preventDefault()
      providerList?.querySelector<HTMLButtonElement>('[aria-current="true"]')?.focus()
      return
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      moveFocus(event.key === 'ArrowDown' ? 1 : -1, (inProviders ? providerList : inModels ? modelList : null) ?? undefined)
    }
  }

  const onBlur = (event: FocusEvent<HTMLDivElement>): void => {
    if (dialog) return
    // Disabling a saving control can blur it without a new focus target.
    if (event.relatedTarget === null || dragging.current) return
    if (event.relatedTarget instanceof Node && (rootRef.current?.contains(event.relatedTarget) || menuRef.current?.contains(event.relatedTarget))) return
    close()
  }

  const settleSelection = (accepted: boolean): void => {
    if (accepted) {
      if (rootRef.current !== null) close(true)
      return
    }
    const message = directory.getSnapshot().error
    if (message !== null) {
      toastSeq.current += 1
      setToast({ seq: toastSeq.current, text: t('error.action', { message }) })
    }
  }

  const choose = (selection: ModelSelection): void => {
    if (state.current?.provider === selection.provider && state.current.model === selection.model) {
      close(true)
      return
    }
    lastActionRef.current = 'select'
    void select(selection).then(accepted => {
      if (accepted && !pickerOnly && !independent) recents?.recordChoice(selection)
      settleSelection(accepted)
    })
  }

  const chooseEffort = (effort: string | undefined, keepOpen = false): void => {
    if (state.current === null) return
    if ((independent ? state.current.reasoningEffort : effectiveEffort) === effort) {
      if (!keepOpen) close(true)
      return
    }
    const selection: ModelSelection = {
      provider: state.current.provider,
      model: state.current.model,
      ...effort === undefined ? {} : { reasoningEffort: effort },
    }
    lastActionRef.current = 'select'
    void select(selection).then(accepted => {
      if (!accepted || !keepOpen) settleSelection(accepted)
    })
  }

  const waiting = state.current === null && state.status === 'loading'
  const modelLabel = waiting
    ? t('trigger.loading')
    : currentChoice?.model.name
      ?? (state.current === null ? t('trigger.fallback') : `${state.current.provider}/${state.current.model}`)
  const providerLabel = state.groups.find(group => group.id === state.current?.provider)?.name
    ?? state.current?.provider
  const routeLabel = providerLabel === undefined ? modelLabel : `${currentChoice?.model.name ?? state.current?.model} · ${providerLabel}`
  const triggerLabel = effortLabel === undefined ? routeLabel : `${routeLabel} · ${effortLabel}`
  const triggerAria = waiting
    ? t('trigger.loading')
    : state.current === null
      ? t('trigger.selectAria')
      : effortLabel === undefined
        ? t('trigger.aria', { model: modelLabel })
        : t('trigger.ariaEffort', { model: modelLabel, effort: effortLabel })
  itemRefs.current = []
  let itemIndex = 0
  const itemRef = () => {
    const at = itemIndex++
    return (node: HTMLButtonElement | null) => { itemRefs.current[at] = node }
  }

  const mark = (group: { id: string; name: string }, model?: { id: string; name: string }, size = 16) => (
    <ModelBrand override={Brand} provider={group.id} providerName={group.name} model={model?.id} name={model?.name} size={size} />
  )

  const providerRow = (provider: string | null, name: string, active: boolean) => (
    <button
      ref={itemRef()}
      type="button"
      role="menuitem"
      className={clsx(css.option, css.provider)}
      aria-current={active}
      aria-controls={`${id}-models`}
      title={name}
      key={provider === null ? 'frequent' : `provider:${provider}`}
      onFocus={() => { setBrowsedProvider(provider) }}
      onClick={() => { setBrowsedProvider(provider) }}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse' && !modelListRef.current?.contains(document.activeElement)) {
          setBrowsedProvider(provider)
        }
      }}
    >
      {provider !== null && mark({ id: provider, name })}
      <span className={css.modelName}>{name}</span>
      <IconChevronRightOutlineRegular />
    </button>
  )

  const Surface = dialog ? Modal : MenuSurface
  const menu = (
        <Surface
          {...dialog ? { open, onClose: () => close(true), title: recentText('title'), closeLabel: recentText('close'), contentClassName: css.dialogContent } : { id: `${id}-menu`, role: 'menu', ref: menuRef }}
          className={dialog ? css.dialog : clsx(css.menu, floating && css.floating, catalogOpen && css.catalogMenu)}
          style={dialog ? undefined : { maxHeight: menuHeight, ...(floating ? position ?? { visibility: 'hidden' } : {}) }}
          aria-label={t('menu.aria')}
          aria-busy={state.status === 'loading' || busy}
        >
          {pane === 'root' && (
            <div className={css.effortCard}>
              <div className={css.cardHeading}>
                {loadSpeed !== undefined && <button type="button" className={css.fastButton} disabled={!speed?.visible || speedBusy || locked} aria-label={speed?.visible ? `快速模式：${speed.tier === 'fast' ? '已开启' : '未开启'}` : '当前模型不支持快速模式'} aria-pressed={speed?.tier === 'fast'} title={speed?.visible ? '快速模式（消耗更多用量）' : '当前模型不支持快速模式'} onClick={() => {
                  if (!speed?.visible || !setSpeed) return
                  setSpeedBusy(true)
                  const tier = speed.tier === 'fast' ? 'standard' : 'fast'
                  void setSpeed(tier).then(accepted => {
                    if (accepted) updateSpeed({ visible: true, tier })
                    else { toastSeq.current += 1; setToast({ seq: toastSeq.current, text: '快速模式切换失败，请重试' }) }
                  }).finally(() => setSpeedBusy(false))
                }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m13 2-9 12h7l-1 8 10-12h-7l0-8Z" /></svg></button>}
                <button ref={itemRef()} type="button" role="menuitem" aria-label={`${t('menu.model')} ${modelLabel}`} className={css.modelHeading} onClick={() => { setPane('model') }}>
                  {reasoning !== undefined && <span className={css.effortCaption}>{previewEffortLabel}<IconChevronRightOutlineRegular /></span>}
                  <span className={css.modelCaption}>{modelLabel}<IconChevronRightOutlineRegular /></span>
                  {providerLabel !== undefined && <span className={css.providerCaption} title={providerLabel}>{providerLabel}</span>}
                </button>
                {reasoning !== undefined && <button type="button" className={css.resetEffort} aria-label={t('effort.providerDefault')} title={t('effort.providerDefault')} disabled={busy || locked} onClick={() => { chooseEffort(independent ? undefined : reasoning.defaultEffort, true) }}>↺</button>}
              </div>
              {reasoning !== undefined && (
                <div className={css.effortTrack}>
                  <div className={css.effortFill} style={{ width: `${effortChoices.length <= 1 ? 0 : (effortDraft ?? effortIndex) / (effortChoices.length - 1) * 100}%` }} />
                  <div className={css.effortStops} aria-hidden="true">{effortChoices.map(choice => <span key={choice.key} />)}</div>
                  <input type="range" aria-label={t('menu.effort')} aria-valuetext={previewEffortLabel} min={0} max={Math.max(0, effortChoices.length - 1)} step={1} value={effortDraft ?? effortIndex} disabled={busy || locked || effortChoices.length < 2}
                    onPointerDown={event => { dragging.current = true; event.currentTarget.setPointerCapture?.(event.pointerId) }}
                    onPointerUp={event => {
                      if (!dragging.current) return
                      dragging.current = false
                      setEffortDraft(null)
                      chooseEffort(effortChoices[Number(event.currentTarget.value)]?.effort, true)
                    }}
                    onPointerCancel={() => { dragging.current = false; setEffortDraft(null) }}
                    onChange={event => {
                      const index = Number(event.target.value)
                      if (dragging.current) setEffortDraft(index)
                      else chooseEffort(effortChoices[index]?.effort, true)
                    }} />
                </div>
              )}
            </div>
          )}

          {pane === 'model' && recents !== undefined && (
            <div className={clsx(css.groups, 'scrollable')}>
              {recentState.loading && <div className={css.status}>{recentText('loading')}</div>}
              {recentState.unavailable && <div className={css.status} role="status">{recentText('unavailable')}</div>}
              {recentChoices.map(({ group, model }) => {
                const selected = state.current?.provider === group.id && state.current?.model === model.id
                return <button ref={itemRef()} type="button" role="menuitemradio" aria-checked={selected}
                  className={clsx(css.option, selected && css.selected)} key={routeKey({ provider: group.id, model: model.id })}
                  title={`${model.name} · ${group.name}`} disabled={busy || locked}
                  onClick={() => { choose({ provider: group.id, model: model.id }) }}>
                  {mark(group, model)}
                  <span className={css.optionCopy}><span className={css.modelName}>{model.name}</span><span className={css.providerCaption}>{group.name}</span></span>
                  <span className={css.check}>{selected ? <IconCheckOutlineRegular /> : null}</span>
                </button>
              })}
              {!recentState.loading && recentChoices.length === 0 && <div className={css.empty}>{recentText('empty')}</div>}
              <button ref={itemRef()} type="button" role="menuitem" className={css.cell} onClick={() => { setSearchQuery(''); setBrowsedProvider(undefined); setPane('all') }}>
                <span className={css.cellLabel}>{recentText('more')}</span><IconChevronRightOutlineRegular />
              </button>
            </div>
          )}
          {catalogOpen && (
            <>
              {pane === 'all' && !dialog && <button type="button" className={css.cell} onClick={() => { setPane('model') }}>{recentText('back')}</button>}
              {state.status === 'loading' && (
                <div className={css.status}>{t('status.loading')}</div>
              )}
              {state.error !== null && lastActionRef.current === 'load' && (
                <div className={css.error}>
                  <span>{t('error.action', { message: state.error })}</span>
                  <button type="button" className={css.retry} onClick={reload}>{t('retry')}</button>
                </div>
              )}
              {state.failures.map(failure => (
                <div className={css.warning} key={failure.id}>
                  <span>{t('warning.groupLoad', { name: failure.name, message: failure.message })}</span>
                  <button type="button" className={css.retry} onClick={reload}>{t('retry')}</button>
                </div>
              ))}
              <Input
                ref={modelSearchRef}
                data-modal-autofocus={dialog || undefined}
                className={css.search}
                type="search"
                value={searchQuery}
                placeholder={recentText('search')}
                aria-label={recentText('search')}
                disabled={busy}
                onChange={(event) => { setSearchQuery(event.currentTarget.value) }}
              />
              {(showFrequentGroup || activeGroup) && <div className={css.catalog}>
                <div ref={providerListRef} role="group" aria-label={recentText('providers')} className={clsx(css.providers, 'scrollable')}>
                  {hasFrequentGroup && providerRow(null, recentText('frequent'), showFrequentGroup)}
                  {filteredGroups.map(group => providerRow(group.id, group.name, !showFrequentGroup && activeGroup?.id === group.id))}
                </div>
                {showFrequentGroup ? <section ref={modelListRef} id={`${id}-models`} role="group" aria-label={recentText('frequent')} className={clsx(css.groups, 'scrollable')}>
                  {recentChoices.map(({group, model}) => <button ref={itemRef()} type="button" role="menuitemradio" aria-checked={state.current?.provider === group.id && state.current?.model === model.id} className={css.option} key={routeKey({provider:group.id,model:model.id})} disabled={busy || locked} onClick={() => choose({provider:group.id,model:model.id})}>
                    {mark(group, model)}
                    <span className={css.optionCopy}><span className={css.modelName}>{model.name}</span><span className={css.providerCaption}>{group.name}</span></span>
                    <span className={css.check}>{state.current?.provider === group.id && state.current?.model === model.id ? <IconCheckOutlineRegular/> : null}</span>
                  </button>)}
                </section> : activeGroup && (
                    <section ref={modelListRef} id={`${id}-models`} role="group" aria-label={activeGroup.name} className={clsx(css.groups, 'scrollable')} key={activeGroup.id}>
                      {activeGroup.models.map((model) => {
                        const selected = state.current?.provider === activeGroup.id && state.current.model === model.id
                        return (
                          <button
                            ref={itemRef()}
                            type="button"
                            role="menuitemradio"
                            aria-checked={selected}
                            className={clsx(css.option, selected && css.selected)}
                            key={model.id}
                            title={model.name}
                            disabled={busy || locked}
                            onClick={() => { choose({ provider: activeGroup.id, model: model.id }) }}
                          >
                            {mark(activeGroup, model)}
                            <span className={css.optionCopy}>
                              <span className={css.modelName}>{model.name}</span>
                              {independent && !pickerOnly && model.description && <span className={css.providerCaption}>{model.description}</span>}
                            </span>
                            <span className={css.check}>
                              {selected ? <IconCheckOutlineRegular /> : null}
                            </span>
                          </button>
                        )
                      })}
                    </section>
                )}
              </div>}
              {state.status === 'ready' && choices.length === 0 && (
                <div className={css.empty}>{t('empty.models')}</div>
              )}
              {state.status === 'ready' && choices.length > 0 && filteredGroups.length === 0 && (
                <div className={css.empty} role="status">{recentText('noMatch')}</div>
              )}
              {manage && <button ref={itemRef()} type="button" role="menuitem" className={css.cell} onClick={() => { close(); manage.open() }}>
                <span className={css.cellLabel}>{manage.label}</span><IconChevronRightOutlineRegular />
              </button>}
            </>
          )}


        </Surface>
  )
  return (
    <div ref={rootRef} className={clsx(css.root, pickerOnly && css.settingsPicker, embedded && css.embedded)} data-menu-side={menuSide} onKeyDown={onRootKeyDown} onBlur={onBlur}>
      <button
        ref={triggerRef}
        type="button"
        className={clsx(css.trigger, label !== undefined && css.labeledTrigger)}
        aria-label={triggerAria}
        aria-haspopup={dialog ? 'dialog' : 'menu'}
        aria-expanded={open}
        aria-controls={open && !dialog ? `${id}-menu` : undefined}
        title={speed?.visible && speed.tier === 'fast' ? `${triggerLabel} · 快速模式` : triggerLabel}
        disabled={locked}
        onClick={() => {
          if (open) {
            close()
          } else {
            show()
          }
        }}
      >
        {speed?.visible && speed.tier === 'fast' && <svg className={css.triggerFast} data-fast-mode="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m13 2-9 12h7l-1 8 10-12h-7V2Z" /></svg>}
        {label !== undefined && <span className={css.triggerPrefix}>{label}</span>}
        {state.current !== null && providerLabel !== undefined && mark({ id: state.current.provider, name: providerLabel }, { id: state.current.model, name: modelLabel }, 14)}
        <span className={css.triggerLabel}>{routeLabel}</span>
        {!pickerOnly && effortLabel !== undefined && <span className={css.triggerEffort}>{effortLabel}</span>}
        <IconChevronDownOutlineRegular className={clsx(css.chevron, open && css.chevronOpen)} />
      </button>

      {open && (floating ? createPortal(menu, document.body) : menu)}

      {toast !== null && (
        <Toast
          key={toast.seq}
          text={toast.text}
          icon={<IconWarningOutlineRegular />}
          anchor={rootRef.current?.closest<HTMLElement>('[data-composer-card]') ?? null}
          onDone={() => { setToast(null) }}
        />
      )}
    </div>
  )
}
