let inactivityTimeout: number | null = null;
let eventListeners: { [key: string]: () => void } = {};
const TIMEOUT_MINUTES = 60;
const ACTIVITY_EVENTS = ['mousemove', 'keypress', 'click', 'scroll', 'touchstart'];

function logSessionEvent(event: string) {
  try {
    console.debug(`[Session] ${event}`);
  } catch (err) {
    // Ignore logging errors
  }
}

function resetInactivityTimer(callback: () => void) {
  if (inactivityTimeout) {
    window.clearTimeout(inactivityTimeout);
  }
  inactivityTimeout = window.setTimeout(callback, TIMEOUT_MINUTES * 60 * 1000);
  logSessionEvent('Timer reset');
}

export function startInactivityTimer(callback: () => void) {
  try {
    const resetTimer = () => resetInactivityTimer(callback);
  
    // Store event listeners
    ACTIVITY_EVENTS.forEach(event => {
      eventListeners[event] = resetTimer;
    });
    
    eventListeners.visibilitychange = () => {
      if (document.visibilityState === 'visible') {
        resetTimer();
        logSessionEvent('Tab visible - timer reset');
      }
    };

    // Add event listeners
    Object.entries(eventListeners).forEach(([event, listener]) => {
      window.addEventListener(event, listener);
    });

    resetInactivityTimer(callback);
    logSessionEvent('Inactivity timer started');
  } catch (err) {
    console.error('[Session] Failed to start inactivity timer:', err);
  }
}

export function stopInactivityTimer() {
  try {
    if (inactivityTimeout) {
      window.clearTimeout(inactivityTimeout);
      inactivityTimeout = null;
    }

    // Remove all event listeners
    Object.entries(eventListeners).forEach(([event, listener]) => {
      window.removeEventListener(event, listener);
    });
    eventListeners = {};
    
    logSessionEvent('Inactivity timer stopped');
  } catch (err) {
    console.error('[Session] Failed to stop inactivity timer:', err);
  }
}