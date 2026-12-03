import { useEffect, useId, useRef, useState } from 'react'
import { t as T, IS_AR } from '../i18n.js'

// A small panel of reading aids: theme, text size, contrast, the reading
// guide, and read-aloud. It is a disclosure (not a modal): the page stays
// usable while it is open, Escape or a click outside closes it.

function Choice({ legend, name, options, value, onChange, hint }) {
  const hintId = useId()
  return (
    <fieldset className="choice" aria-describedby={hint ? hintId : undefined}>
      <legend>{legend}</legend>
      <div className="choice-options">
        {options.map(([v, label]) => (
          <label key={v} className={`choice-option${value === v ? ' is-on' : ''}`}>
            <input
              type="radio"
              name={name}
              value={v}
              checked={value === v}
              onChange={() => onChange(v)}
            />
            <span className="mark" aria-hidden="true" />
            {label}
          </label>
        ))}
      </div>
      {hint && (
        <p className="choice-hint" id={hintId}>
          {hint}
        </p>
      )}
    </fieldset>
  )
}

// Focus helpers: when a control disappears (the panel closes, the reader bar
// goes away), keyboard focus moves to the next sensible control instead of
// falling back to the start of the page.
const focusSoon = (selector) =>
  requestAnimationFrame(() =>
    requestAnimationFrame(() => document.querySelector(selector)?.focus()),
  )

export function ReadingOptions({ settings, update, reset, reader }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef(null)
  const button = useRef(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    const onDown = (e) => {
      if (!wrap.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const startReading = () => {
    reader.start()
    // Get the panel out of the way of the text being read, and hand focus to
    // the reader bar's Pause button.
    setOpen(false)
    focusSoon('.reader-bar .reader-toggle')
  }

  return (
    <div className="reading" ref={wrap}>
      <button
        ref={button}
        type="button"
        className="reading-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        {T.reading.button}
      </button>
      <div className="reading-panel" id={panelId} hidden={!open} role="group" aria-label={T.reading.button}>
        <Choice
          legend={T.reading.theme}
          name="theme"
          value={settings.theme}
          onChange={(v) => update({ theme: v })}
          options={[
            ['system', T.reading.system],
            ['light', T.reading.light],
            ['dark', T.reading.dark],
          ]}
        />
        <Choice
          legend={T.reading.textSize}
          name="text"
          value={settings.text}
          onChange={(v) => update({ text: v })}
          options={[
            ['standard', T.reading.standard],
            ['large', T.reading.large],
            ['larger', T.reading.larger],
          ]}
        />
        <Choice
          legend={T.reading.contrast}
          name="contrast"
          value={settings.contrast}
          onChange={(v) => update({ contrast: v })}
          options={[
            ['standard', T.reading.standard],
            ['high', T.reading.high],
          ]}
          hint={T.reading.contrastHint}
        />
        {/* The reading guide bolds the start of each word, which does not
            work in joined Arabic script, so the Arabic page leaves it out. */}
        {!IS_AR && (
          <Choice
            legend={T.reading.guide}
            name="easyRead"
            value={settings.easyRead ? 'on' : 'off'}
            onChange={(v) => update({ easyRead: v === 'on' })}
            options={[
              ['off', T.reading.off],
              ['on', T.reading.on],
            ]}
            hint={T.reading.guideHint}
          />
        )}

        <fieldset className="choice">
          <legend>{T.reading.readAloud}</legend>
          {reader.supported ? (
            <>
              <div className="choice-actions">
                {reader.status === 'idle' ? (
                  <button type="button" className="action" onClick={startReading}>
                    {T.reading.start}
                  </button>
                ) : (
                  <>
                    <button type="button" className="action reader-toggle" onClick={reader.toggle}>
                      {reader.status === 'speaking' ? T.reading.pause : T.reading.resume}
                    </button>
                    <button
                      type="button"
                      className="action"
                      onClick={() => {
                        reader.stop()
                        focusSoon('.reading-panel .choice-actions .action')
                      }}
                    >
                      {T.reading.stop}
                    </button>
                  </>
                )}
              </div>
              <p className="choice-hint">
                {T.reading.readHint}
              </p>
              <Choice
                legend={T.reading.speed}
                name="rate"
                value={settings.rate}
                onChange={(v) => update({ rate: v })}
                options={[
                  ['slower', T.reading.slower],
                  ['normal', T.reading.normal],
                  ['faster', T.reading.faster],
                ]}
              />
            </>
          ) : (
            <p className="choice-hint">{T.reading.noSpeech}</p>
          )}
        </fieldset>

        <p className="choice-hint reading-saved">{T.reading.saved}</p>
        <div className="reading-foot">
          <button type="button" className="text-button" onClick={reset}>
            {T.reading.reset}
          </button>
          <button
            type="button"
            className="text-button"
            onClick={() => {
              setOpen(false)
              button.current?.focus()
            }}
          >
            {T.reading.close}
          </button>
        </div>
      </div>
    </div>
  )
}

// While the page is being read aloud, a small bar stays on screen so the
// reader can pause or stop without reopening the panel. Pause and Resume are
// one button, so keyboard focus stays put when it changes.
export function ReaderBar({ reader }) {
  if (reader.status === 'idle') return null
  return (
    <div className="reader-bar" role="region" aria-label={T.reading.barLabel}>
      <span className="reader-state" aria-live="polite">
        <span className="mark" aria-hidden="true" />
        {reader.status === 'speaking' ? T.reading.speaking : T.reading.paused}
      </span>
      <button type="button" className="action reader-toggle" onClick={reader.toggle}>
        {reader.status === 'speaking' ? T.reading.pause : T.reading.resume}
      </button>
      <button
        type="button"
        className="action"
        onClick={() => {
          reader.stop()
          focusSoon('.reading-toggle')
        }}
      >
        {T.reading.stop}
      </button>
    </div>
  )
}
