(() => {
  const playerIcons = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8.5 6.25v11.5L18 12 8.5 6.25Z"></path></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6.5" y="5.5" width="3.75" height="13" rx="1.2" fill="currentColor"></rect><rect x="13.75" y="5.5" width="3.75" height="13" rx="1.2" fill="currentColor"></rect></svg>',
    volume: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4Zm11.5.2v5.6a4 4 0 0 0 0-5.6Zm0-3.3v2.3a6 6 0 0 1 0 7.6v2.3a8 8 0 0 0 0-12.2Z"></path></svg>',
    muted: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4Zm11.2.4-1.4 1.4 2.2 2.2-2.2 2.2 1.4 1.4 2.2-2.2 2.2 2.2 1.4-1.4-2.2-2.2 2.2-2.2-1.4-1.4-2.2 2.2-2.2-2.2Z"></path></svg>',
    settings: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.61-.22l-2.39.96a7.14 7.14 0 0 0-1.63-.94l-.36-2.54a.49.49 0 0 0-.49-.42h-3.84a.49.49 0 0 0-.49.42l-.36 2.54c-.58.23-1.13.55-1.63.94l-2.39-.96a.5.5 0 0 0-.61.22L2.71 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .61.22l2.39-.96c.5.39 1.05.71 1.63.94l.36 2.54a.49.49 0 0 0 .49.42h3.84a.49.49 0 0 0 .49-.42l.36-2.54c.58-.23 1.13-.55 1.63-.94l2.39.96a.5.5 0 0 0 .61-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.6A3.6 3.6 0 1 1 15.6 12 3.6 3.6 0 0 1 12 15.6Z"></path></svg>',
  }
  const playbackSpeeds = [0.75, 1, 1.25, 1.5, 2]

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) {
      return '--:--'
    }

    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = String(Math.floor(seconds % 60)).padStart(2, '0')
    return `${minutes}:${remainingSeconds}`
  }

  function createPlayer(wrapper, index) {
    if (wrapper.dataset.enhanced === 'true') {
      return
    }

    const audio = wrapper.querySelector('.lb-sp-player__audio, audio')
    if (!audio) {
      console.error('LB audio player needs an audio element.')
      return
    }

    const label = audio.getAttribute('aria-label') || 'Audio del artículo'
    const controlsId = `lb-sp-controls-${index}`
    const headingId = `${controlsId}-heading`
    const popoverId = `lb-sp-settings-${index}`
    const speedOptions = playbackSpeeds.map((speed) => {
      const selected = speed === 1
      return `<button type="button" class="lb-sp-player__speed-option${selected ? ' is-selected' : ''}" role="radio" aria-checked="${selected}" data-speed="${speed}">${speed}×</button>`
    }).join('')

    const controls = document.createElement('div')
    controls.className = 'lb-sp-player__controls'
    controls.id = controlsId
    controls.setAttribute('role', 'group')
    controls.setAttribute('aria-label', `Controles de reproducción: ${label}`)
    controls.innerHTML = `
      <button class="lb-sp-player__button lb-sp-player__play" type="button" aria-label="Reproducir audio" aria-pressed="false">
        ${playerIcons.play}
      </button>
      <button class="lb-sp-player__preview" type="button" aria-labelledby="${headingId}">
        <span class="lb-sp-player__heading" id="${headingId}">Escuchá el artículo</span>
        <span class="lb-sp-player__preview-duration" aria-hidden="true"></span>
      </button>
      <div class="lb-sp-player__console">
        <div class="lb-sp-player__time-bar">
          <span class="lb-sp-player__current">0:00</span>
          <div class="lb-sp-player__timeline">
            <input class="lb-sp-player__progress" type="range" min="0" max="100" step="0.1" value="0" aria-label="Posición del audio">
          </div>
          <span class="lb-sp-player__duration">--:--</span>
        </div>
        <div class="lb-sp-player__actions">
          <button class="lb-sp-player__icon-btn lb-sp-player__mute" type="button" aria-label="Silenciar audio" aria-pressed="false">
            ${playerIcons.volume}
          </button>
          <button class="lb-sp-player__icon-btn lb-sp-player__settings-toggle" type="button" aria-label="Opciones de reproducción" aria-expanded="false" aria-controls="${popoverId}">
            ${playerIcons.settings}
          </button>
        </div>
        <div class="lb-sp-player__popover" id="${popoverId}" role="dialog" aria-label="Opciones de reproducción" hidden>
          <div class="lb-sp-player__popover-section">
            <span class="lb-sp-player__popover-label">Velocidad</span>
            <div class="lb-sp-player__speed-list" role="radiogroup" aria-label="Velocidad de reproducción">
              ${speedOptions}
            </div>
          </div>
          <div class="lb-sp-player__popover-section">
            <div class="lb-sp-player__popover-header">
              <span class="lb-sp-player__popover-label">Volumen</span>
              <span class="lb-sp-player__volume-value">100%</span>
            </div>
            <input class="lb-sp-player__volume-range" type="range" min="0" max="1" step="0.05" value="1" aria-label="Volumen">
          </div>
        </div>
      </div>
      <span class="lb-sp-player__status screen-reader-text" role="status" aria-live="polite"></span>
    `
    audio.classList.add('lb-sp-player__audio')
    audio.insertAdjacentElement('afterend', controls)

    const playButton = controls.querySelector('.lb-sp-player__play')
    const preview = controls.querySelector('.lb-sp-player__preview')
    const previewDuration = controls.querySelector('.lb-sp-player__preview-duration')
    const muteButton = controls.querySelector('.lb-sp-player__mute')
    const settingsButton = controls.querySelector('.lb-sp-player__settings-toggle')
    const popover = controls.querySelector('.lb-sp-player__popover')
    const speedButtons = controls.querySelectorAll('.lb-sp-player__speed-option')
    const progress = controls.querySelector('.lb-sp-player__progress')
    const volume = controls.querySelector('.lb-sp-player__volume-range')
    const volumeValue = controls.querySelector('.lb-sp-player__volume-value')
    const currentTime = controls.querySelector('.lb-sp-player__current')
    const duration = controls.querySelector('.lb-sp-player__duration')
    const status = controls.querySelector('.lb-sp-player__status')
    let lastVolume = audio.volume || 1

    function updateRangeFill(input) {
      const minimum = Number(input.min) || 0
      const maximum = Number(input.max) || 100
      const value = Number(input.value)
      const percentage = maximum > minimum
        ? ((value - minimum) / (maximum - minimum)) * 100
        : 0
      input.style.setProperty('--lb-sp-progress', `${percentage}%`)
    }

    function activateConsole() {
      wrapper.classList.add('is-activated')
    }

    function setPopoverOpen(isOpen) {
      popover.hidden = !isOpen
      settingsButton.setAttribute('aria-expanded', String(isOpen))
      wrapper.classList.toggle('is-settings-open', isOpen)
    }

    function updatePlayState() {
      const isPlaying = !audio.paused && !audio.ended
      if (isPlaying) {
        activateConsole()
      }
      wrapper.classList.toggle('is-playing', isPlaying)
      playButton.innerHTML = isPlaying ? playerIcons.pause : playerIcons.play
      playButton.setAttribute('aria-label', isPlaying ? 'Pausar audio' : 'Reproducir audio')
      playButton.setAttribute('aria-pressed', String(isPlaying))
    }

    function updateMuteState() {
      const isMuted = audio.muted || audio.volume === 0
      const percent = isMuted ? 0 : Math.round(audio.volume * 100)
      muteButton.innerHTML = isMuted ? playerIcons.muted : playerIcons.volume
      muteButton.setAttribute('aria-label', isMuted ? 'Activar sonido' : 'Silenciar audio')
      muteButton.setAttribute('aria-pressed', String(isMuted))
      volumeValue.textContent = `${percent}%`
    }

    function updateSpeedState(rate) {
      speedButtons.forEach((button) => {
        const selected = Number(button.dataset.speed) === rate
        button.classList.toggle('is-selected', selected)
        button.setAttribute('aria-checked', String(selected))
      })
    }

    function updateProgress() {
      const usableDuration = Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.duration
        : 0
      const currentSeconds = Number.isFinite(audio.currentTime) ? audio.currentTime : 0
      progress.disabled = usableDuration === 0
      progress.value = usableDuration === 0
        ? '0'
        : String((Math.min(currentSeconds, usableDuration) / usableDuration) * 100)
      currentTime.textContent = formatTime(currentSeconds)
      duration.textContent = usableDuration > 0 ? formatTime(usableDuration) : '--:--'
      previewDuration.textContent = usableDuration > 0
        ? `${formatTime(usableDuration)} min`
        : ''
      progress.setAttribute('aria-valuetext', `${formatTime(currentSeconds)} de ${duration.textContent}`)
      updateRangeFill(progress)
    }

    function togglePlayback() {
      if (!audio.paused && !audio.ended) {
        audio.pause()
        return
      }

      activateConsole()
      try {
        const playback = audio.play()
        if (playback && typeof playback.catch === 'function') {
          playback.catch((error) => {
            status.textContent = 'No se pudo reproducir el audio. Probá nuevamente.'
            console.error('LB audio playback failed.', error)
          })
        }
      } catch (error) {
        status.textContent = 'No se pudo reproducir el audio. Probá nuevamente.'
        console.error('LB audio playback failed.', error)
      }
    }

    playButton.addEventListener('click', togglePlayback)
    preview.addEventListener('click', togglePlayback)

    muteButton.addEventListener('click', () => {
      if (audio.muted || audio.volume === 0) {
        if (audio.volume === 0) {
          audio.volume = lastVolume
        }
        audio.muted = false
      } else {
        lastVolume = audio.volume
        audio.muted = true
      }
      updateMuteState()
    })

    settingsButton.addEventListener('click', () => {
      setPopoverOpen(popover.hidden)
    })

    speedButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const rate = Number(button.dataset.speed) || 1
        audio.playbackRate = rate
        updateSpeedState(rate)
        status.textContent = `Velocidad de reproducción: ${rate}×.`
      })
    })

    document.addEventListener('click', (event) => {
      if (!popover.hidden && !wrapper.contains(event.target)) {
        setPopoverOpen(false)
      }
    })

    wrapper.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !popover.hidden) {
        setPopoverOpen(false)
        settingsButton.focus()
      }
    })

    progress.addEventListener('input', () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = (Number(progress.value) / 100) * audio.duration
        updateProgress()
      }
    })

    volume.addEventListener('input', () => {
      audio.volume = Number(volume.value)
      audio.muted = audio.volume === 0
      if (audio.volume > 0) {
        lastVolume = audio.volume
      }
      updateMuteState()
      updateRangeFill(volume)
    })

    audio.addEventListener('loadedmetadata', updateProgress)
    audio.addEventListener('durationchange', updateProgress)
    audio.addEventListener('timeupdate', updateProgress)
    audio.addEventListener('play', updatePlayState)
    audio.addEventListener('pause', updatePlayState)
    audio.addEventListener('ended', updatePlayState)
    audio.addEventListener('ratechange', () => updateSpeedState(audio.playbackRate))
    audio.addEventListener('volumechange', () => {
      volume.value = String(audio.muted ? 0 : audio.volume)
      if (!audio.muted && audio.volume > 0) {
        lastVolume = audio.volume
      }
      updateMuteState()
      updateRangeFill(volume)
    })
    audio.addEventListener('waiting', () => {
      wrapper.classList.add('is-loading')
      status.textContent = 'Cargando audio.'
    })
    audio.addEventListener('playing', () => {
      wrapper.classList.remove('is-loading', 'has-error')
      status.textContent = 'Reproduciendo audio.'
    })
    audio.addEventListener('pause', () => {
      if (!audio.ended) {
        status.textContent = 'Audio en pausa.'
      }
    })
    audio.addEventListener('ended', () => {
      status.textContent = 'Audio finalizado.'
    })
    audio.addEventListener('error', () => {
      wrapper.classList.add('has-error')
      wrapper.classList.remove('is-loading')
      status.textContent = 'No se pudo cargar el audio.'
    })

    audio.controls = false
    audio.tabIndex = -1
    wrapper.dataset.enhanced = 'true'
    wrapper.classList.add('lb-sp-player--enhanced')
    updatePlayState()
    updateMuteState()
    updateSpeedState(audio.playbackRate || 1)
    updateProgress()
    updateRangeFill(volume)
  }

  function init() {
    document.querySelectorAll('.lb-sp-player').forEach(createPlayer)
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
