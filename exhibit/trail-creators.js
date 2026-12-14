/* The same team credits appear on the title screen and after the film. */
(() => {
  const members = [
    ['Ali Vaezi', 'art/creators/1.webp', true],
    ['Nastaran Mousavi Jad', 'art/creators/2.webp'],
    ['Fatemeh Sadeghi', 'art/creators/3.webp'],
    ['Mersedeh Najmabadi', 'art/creators/4.webp'],
  ];
  window.Trail.creators = {
    course: 'Digital Heritage · Politecnico di Torino',
    names: members.map(([name]) => `<span>${name}</span>`).join(' '),
    portraits: t => `<section class="creator-credits" aria-label="${t('Our team', 'Il nostro team')}">
      ${members.map(([name, photo, visiting]) => `<figure>
        <img src="${photo}" alt="" width="128" height="128">
        <figcaption>${name}<small>PoliTo${visiting ? ` · <span>TU/e (${t('visiting', 'in visita')})</span>` : ''}</small></figcaption>
      </figure>`).join('')}
    </section>
    <section class="creator-affiliations" aria-label="${t('University affiliations', 'Affiliazioni universitarie')}">
      <img src="art/creators/logo_polito.png" width="960" height="407" alt="Politecnico di Torino">
      <img src="art/creators/logo_tue.png" width="960" height="262" alt="Eindhoven University of Technology">
    </section>`,
  };
})();
