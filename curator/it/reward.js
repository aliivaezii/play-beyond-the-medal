'use strict';

// Called after save. The finished print stays on screen until the visitor chooses to leave.
function revealSeal() {
  const f = state.finalLabel,
    preview = typeof labelPreview !== 'undefined' && labelPreview,
    works = [0, 1, 2, 3].map((n) => state.portfolio?.[n]?.art),
    showWorks = !preview && works.every((id) => records[id]?.img);
  cleanup();
  phase = 'reveal';
  document.body.dataset.scene = 'seal';
  const room = document.createElement('section');
  room.className = 'sealRoom' + (f.guided ? '' : ' visitorProof');
  room.setAttribute('aria-labelledby', 'sealHeading');
  room.innerHTML = `
    <div class="sealCurtain" aria-hidden="true"></div>
    <div class="sealLayout">
      <div class="sealKicker">${palace}<span>${preview ? 'Prova di didascalia' : 'Oltre la medaglia'}</span></div>
      <h2 id="sealHeading">${preview ? 'Prova conclusa' : f.guided ? 'In mostra' : 'Bozza pronta'}</h2>
      <figure class="sealDisplay">
        <div class="sealFrame">
          <canvas id="plate" width="1280" height="1280" role="img"></canvas>
          <div class="sealStrike" aria-hidden="true">
            <i class="sealFlare"></i><i class="sealRing"></i>
            <canvas width="640" height="640"></canvas><i class="sealShine"></i>
          </div>
        </div>
      </figure>
      ${
        showWorks
          ? `<div class="sealProof" role="group" aria-label="Le quattro opere che hai scelto">
        ${works.map((id) => `<figure><img alt="${clean(titleOf(id))}" src="media/${records[id].img}"><figcaption>${clean(id)}</figcaption></figure>`).join('')}
      </div>`
          : ''
      }
      <p class="sealNote"></p>
      <button type="button" class="brass sealContinue" aria-describedby="sealHeading">${preview ? 'Vedi la didascalia' : 'Apri la mia mostra'} ${ic('arrow', 20)}</button>
    </div>`;
  stage.replaceChildren(room);
  const plate = room.querySelector('#plate'),
    button = room.querySelector('button'),
    note = room.querySelector('.sealNote'),
    stamp = room.querySelector('.sealStrike canvas');
  plate.setAttribute('aria-label', [labelNote(f), exhibits[f.focus].title, f.text, f.limit, f.cite].join('. '));
  note.textContent = (f.guided
    ? 'Hai scelto la tesi. Il timbro attesta il confronto tra le due viste.'
    : 'Hai confrontato entrambe le viste. Il tuo testo resta una bozza in attesa di una valutazione umana.') +
    (preview ? ' La partita salvata non è cambiata.' : '');
  if (!f.guided) room.querySelector('.sealStrike').hidden = true;
  button.addEventListener('click', () => {
    if (!room.isConnected || animating || button.disabled) return;
    button.disabled = true;
    enter(4, true);
  });
  button.focus({ preventScroll: true });
  const active = () => room.isConnected && !button.disabled && phase === 'reveal';
  room.querySelector('.sealRing').addEventListener(
    'animationstart',
    () => {
      if (active() && !document.hidden && !muted) fx('yes');
    },
    { once: true },
  );
  paintPlate(f.focus)
    .then(() => {
      if (!active()) return;
      // Keep the live canvas and its final seal. Enlarge only the wax for the brief impression.
      plate.getAnimations().forEach((a) => a.cancel());
      if (f.guided && !reduce.matches) {
        const wax = stamp.getContext('2d');
        wax.scale(3.2, 3.2);
        wax.translate(100 - 1084, 100 - 497);
        visitorSeal(wax);
      }
      room.classList.add('sealReady');
      if ((!f.guided || reduce.matches) && !muted && !document.hidden) fx('yes');
    })
    .catch(() => {
      if (!active()) return;
      room.classList.add('sealUnavailable');
      note.textContent = 'Anteprima non disponibile. Puoi ancora consultare il testo e il riferimento alla fonte.';
    });
}
