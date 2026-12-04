(function () {
  const opening = document.getElementById('openingScreen');
  const button = document.getElementById('openInvitation');
  const invitation = document.getElementById('invitationWrapper');
  const content = document.querySelector('.content');
  const scrollCue = content?.querySelector('.scroll-cue');
  if (!opening || !button || !invitation || !content) return;

  const motion = window.WeddingMotion;
  const letter = opening.querySelector('.envelope-letter');
  const startAtAnchor = Boolean(location.hash);
  let openingStarted = false;

  function revealInvitation(focusHeading = false) {
    invitation.removeAttribute('inert');
    invitation.removeAttribute('aria-hidden');
    if (focusHeading || opening.contains(document.activeElement)) {
      content.querySelector('h1')?.focus({ preventScroll: true });
    }
    opening.classList.add('hide');
    opening.setAttribute('inert', '');
    opening.setAttribute('aria-hidden', 'true');
    motion?.start();
  }

  button.addEventListener('click', (event) => {
    if (openingStarted) return;
    openingStarted = true;
    const focusHeading = event.detail === 0;
    button.setAttribute('aria-disabled', 'true');
    window.WeddingMusic?.play();
    const duration = motion?.openingDuration() || 0;
    if (!duration || !letter) {
      revealInvitation(focusHeading);
      return;
    }

    let fallback;
    function finish(event) {
      if (event && (event.target !== letter || event.propertyName !== 'transform')) return;
      opening.removeEventListener('transitionend', finish);
      window.clearTimeout(fallback);
      revealInvitation(focusHeading);
    }
    opening.addEventListener('transitionend', finish);
    opening.classList.add('open-envelope');
    fallback = window.setTimeout(finish, duration + 100);
  });

  content.addEventListener('scroll', () => {
    scrollCue?.classList.toggle('is-hidden', content.scrollTop > 48);
  }, { passive: true });

  if (startAtAnchor) {
    revealInvitation();
    return;
  }
  invitation.setAttribute('inert', '');
  invitation.setAttribute('aria-hidden', 'true');
  opening.hidden = false;
  opening.classList.add('is-ready');
})();
