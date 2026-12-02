import { useEffect, useId, useRef, useState } from 'react'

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
        Reading options
      </button>
      <div className="reading-panel" id={panelId} hidden={!open} role="group" aria-label="Reading options">
        <Choice
          legend="Theme"
          name="theme"
          value={settings.theme}
          onChange={(v) => update({ theme: v })}
          options={[
            ['system', 'System'],
            ['light', 'Light'],
            ['dark', 'Dark'],
          ]}
        />
        <Choice
          legend="Text size"
          name="text"
          value={settings.text}
          onChange={(v) => update({ text: v })}
          options={[
            ['standard', 'Standard'],
            ['large', 'Large'],
            ['larger', 'Larger'],
          ]}
        />
        <Choice
          legend="Contrast"
          name="contrast"
          value={settings.contrast}
          onChange={(v) => update({ contrast: v })}
          options={[
            ['standard', 'Standard'],
            ['high', 'High'],
          ]}
          hint="High contrast makes all text black (white in dark mode) and a little heavier, with thicker lines and underlines."
        />
        <Choice
          legend="Reading guide"
          name="easyRead"
          value={settings.easyRead ? 'on' : 'off'}
          onChange={(v) => update({ easyRead: v === 'on' })}
          options={[
            ['off', 'Off'],
            ['on', 'On'],
          ]}
          hint="Bolds the start of each word and adds space between letters, words and lines."
        />

        <fieldset className="choice">
          <legend>Read aloud</legend>
          {reader.supported ? (
            <>
              <div className="choice-actions">
                {reader.status === 'idle' ? (
                  <button type="button" className="action" onClick={startReading}>
                    Start reading
                  </button>
                ) : (
                  <>
                    <button type="button" className="action reader-toggle" onClick={reader.toggle}>
                      {reader.status === 'speaking' ? 'Pause' : 'Resume'}
                    </button>
                    <button
                      type="button"
                      className="action"
                      onClick={() => {
                        reader.stop()
                        focusSoon('.reading-panel .choice-actions .action')
                      }}
                    >
                      Stop
                    </button>
                  </>
                )}
              </div>
              <p className="choice-hint">
                Starts with the text on your screen and carries on down the page, using your browser’s voice.
              </p>
              <Choice
                legend="Speed"
                name="rate"
                value={settings.rate}
                onChange={(v) => update({ rate: v })}
                options={[
                  ['slower', 'Slower'],
                  ['normal', 'Normal'],
                  ['faster', 'Faster'],
                ]}
              />
            </>
          ) : (
            <p className="choice-hint">This browser has no speech synthesis, so read-aloud is not available here.</p>
          )}
        </fieldset>

        <p className="choice-hint reading-saved">Your choices are saved in this browser for your next visit.</p>
        <div className="reading-foot">
          <button type="button" className="text-button" onClick={reset}>
            Reset to defaults
          </button>
          <button
            type="button"
            className="text-button"
            onClick={() => {
              setOpen(false)
              button.current?.focus()
            }}
          >
            Close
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
    <div className="reader-bar" role="region" aria-label="Read aloud controls">
      <span className="reader-state" aria-live="polite">
        <span className="mark" aria-hidden="true" />
        {reader.status === 'speaking' ? 'Reading aloud' : 'Paused'}
      </span>
      <button type="button" className="action reader-toggle" onClick={reader.toggle}>
        {reader.status === 'speaking' ? 'Pause' : 'Resume'}
      </button>
      <button
        type="button"
        className="action"
        onClick={() => {
          reader.stop()
          focusSoon('.reading-toggle')
        }}
      >
        Stop
      </button>
    </div>
  )
}
