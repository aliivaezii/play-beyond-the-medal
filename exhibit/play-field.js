window.rooms ||= {};
/* Crop. Original panorama and symbolic cart adapted from Beyond the Medal, trail-field.js.
   Their shapes and colours distinguish game pieces. The advice comes from S3, p. 232. */
(() => {
  'use strict';
  const row = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const rotate = (n, element) => row(n, (i) => `<g transform="rotate(${(i * 360) / n})">${element}</g>`);

  // A cut-paper panorama for each farm.
  function panorama(hill) {
    return `
    <defs>
      <linearGradient id="pf-sky" gradientUnits="userSpaceOnUse" y1="-135" y2="165" x2="0">
        <stop stop-color="${hill ? "#47668e":"#45b3de"}"/><stop offset=".97" stop-color="${hill ? "#ccd9db":"#fff5c3"}"/>
      </linearGradient>
      <linearGradient id="pf-earth" x2="0" y2="1">
        <stop stop-color="#e1ae53"/><stop offset="1" stop-color="#a66037"/>
      </linearGradient>
      <linearGradient id="pf-hill" x2="0" y2="1">
        <stop stop-color="#aaca67"/><stop offset="1" stop-color="#599751"/>
      </linearGradient>
      <pattern id="pf-stripes" width="70" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(58)">
        <rect x="0" width="16" height="70" fill="#ffef97"/>
      </pattern>
      <g id="pf-cloud" fill="${hill ? "#bac9d0":"#fffbea"}">
        <path d="M0 0Q-6 -19 20 -19Q28 -56 65 -36Q79 -36 84 -19Q112 -19 111 0Z"/>
        <path d="M16 -1H134M67 8H122" stroke="#fffbea" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g id="pf-tree">
        <path d="M-25 -37Q-32 -54 -14 -79Q5 -103 22 -61Q37 -31 17 -18Q-12 -6 -25 -37" fill="#256858"/>
        <path d="M-25 -37Q-32 -54 -14 -79Q2 -101 11 -62Q16 -18 -25 -37" fill="#478c56"/>
        <path d="M-21 -61Q-7 -94 6 -74Q-5 -80 -9 -52" fill="#a8c85b"/>
        <path d="M0 0L-3 -51M-4 -21L-15 -36M-3 -27L9 -46" stroke="#594432" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g id="pf-fence" stroke="#764530" stroke-width="2">
        <path d="M-2 0H63V10H-2M-2 18H63V27H-2" fill="#cf8951"/>
        <path d="M0 32V-7L5 -12L12 -7V32" fill="#eda45f"/>
        <path d="M3 -6V24M14 3H58" stroke="#ffcd86"/>
        <circle cx="7" cy="3" r="1"/>
      </g>
      <g id="pf-flower">
        ${rotate(6, '<ellipse cy="-6" ry="6" rx="3.3" fill="#fffbea"/>')}
        <circle r="5" fill="#ed962e"/>
      </g>
    </defs>
    <rect y="-260" width="1000" height="620" fill="url(#pf-sky)"/>
    <g class="pf-horizon">
    <g transform="translate(${hill ? 1140:356} 20)">
      ${rotate(12, '<path d="M0 -43V-51" stroke="#fff4b1" stroke-width="4" stroke-linecap="round"/>')}
      <circle r="39" fill="#ffe574" stroke="#fff5c4" stroke-width="5"/>
      <path d="M-25 -7Q-22 -22 -7 -23" stroke="#fffbe0" stroke-width="5" fill="none" stroke-linecap="round"/>
    </g>
    <g opacity=".95" class="pf-drift-a"><use href="#pf-cloud" x="195" y="-35"/><use href="#pf-cloud" x="680" y="-25"/>
      <use href="#pf-cloud" x="48" y="58"/><use href="#pf-cloud" x="417" y="89"/>
      <use href="#pf-cloud" x="775" y="67"/>
      <use href="#pf-cloud" transform="translate(210 40)scale(.62)"/>
      <use href="#pf-cloud" transform="translate(667 38)scale(.55)"/>
    </g>
    <path d="M462 39q6 -2 12 6q4 -9 12 -9M492 28q5 -2 9 4q3 -6 9 -7M535 53q6 -2 12 6q4 -9 12 -9" stroke="#428681" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M0 139Q96 100 185 144Q277 99 423 135Q571 87 675 127Q856 90 1000 118V244H0" fill="#7fb996"/>
    <path d="M0 155Q180 91 352 139T676 135Q818 90 1000 142V240H0" fill="#c6d46b"/>
    <path d="M0 153Q160 92 352 140T676 135Q818 90 1000 142V240H0" fill="url(#pf-stripes)" opacity=".55"/>
    <path d="M200 225Q490 137 596 140Q841 118 1000 181V278H200" fill="url(#pf-hill)"/>
    <path d="M587 147C640 147 560 164 662 165Q757 175 657 202H544C724 163 494 181 587 147" fill="#fccd70"/>
    <g transform="translate(${hill ? 1150:601} 141)" stroke-linejoin="round" stroke="#70412c" stroke-width="2.5">
      <ellipse cx="9" cy="5" rx="43" ry="5" fill="#518a47" stroke="none"/>
      <path d="M-25 3L-17 -69H17L25 3Z" fill="#ffe9ad"/>
      <path d="M8 -69L9 3H25L17 -69" fill="#e9a963" stroke="none"/>
      <path d="M-23 -66L-7 -86Q0 -92 6 -86L23 -66Z" fill="#b64534"/>
      <path d="M-7 3V-11A7 7 0 0 1 7 -11V3M-4 -39H4V-29H-4Z" fill="#39685b"/>
      <g transform="translate(0 -61)">
        <g class="pf-sails">
          ${rotate(4, '<path d="M0 0V-56H-12L-9 -20H0" fill="#fffce1"/><path d="M0 -47H-11M0 -38H-10M0 -29H-9" stroke-width="1.5"/>')}
          <circle r="6" fill="#ec833e"/>
        </g>
      </g>
    </g>
    <g transform="translate(${hill ? 542:312} 155)" stroke="#75412f" stroke-linejoin="round" stroke-width="2">
      <path d="M-35 5V-21L-13 -44H28L40 -23V5Z" fill="#bf4934"/>
      <path d="M-38 -19L-14 -47H29L45 -19H1L-14 -40L-32 -19Z" fill="#385963"/>
      <path d="M-24 5V-14H-7V5ZM-19 -25H-13V-19H-19Z" fill="#5a3827" stroke="#ffe2a1"/>
      <path d="M-23 4L-8 -13M-23 -13L-8 4M14 -10H29M14 0H29" stroke="#ffe2a1"/>
    </g>
    ${[39, 90, 116, 230, 256, 364, 387, 524, 542, 661, 686, 817, 903, 953]
      .map(
        (x, i) =>
          `<use href="#pf-tree" transform="translate(${x} ${161 + (i % 4) * 3})scale(${0.5 + (i % 5) * 0.1})"/>`,
      )
      .join('')}
    <path d="M0 125Q217 155 381 177T701 166T1000 143V236H0" fill="url(#pf-hill)"/>
    ${row(96, (i) => `<circle cx="${(i * 61) % 1000}" cy="${174 + ((i * 19) % 28)}" r="${(i % 3) + 1}" fill="${i % 2 ? '#fcea78' : '#fdf9dd'}"/>`)}
    </g>
    <g class="pf-ground">
    <g transform="translate(-10 196)">${row(17, (i) => `<use href="#pf-fence" x="${i * 60}"/>`)}</g>
    <rect y="225" width="1000" height="135" fill="url(#pf-earth)"/>
    <path d="M0 311H1000" stroke="#ffde85" stroke-width="7"/>
    <path d="M0 317H1000" stroke="#724530" stroke-width="6"/>
    ${row(63, (i) => `<path d="M${i * 16} ${322 + ((i * 23) % 21)}l5 -1" stroke="#7b4830" stroke-width="4" stroke-linecap="round"/>`)}
    <rect y="365" width="1000" height="320" fill="#4a883e"/><g fill="#4a883e">
      ${row(44, (i) => `<ellipse cx="${i * 24}" cy="${368 + ((i * 19) % 15)}" rx="33" ry="${27 + (i % 4) * 6}"/>`)}
    </g>
    <g stroke="#c3cf54" stroke-width="4" stroke-linecap="round">
      ${row(70, (i) => `<path d="M${i * 15} ${349 + ((i * 23) % 17)}l-6 -9m6 9l5 -7"/>`)}
    </g>
    ${row(18, (i) => `<use href="#pf-flower" transform="translate(${(i * 153) % 1000} ${343 + ((i * 5) % 17)})scale(${0.45 + (i % 4) * 0.2})"/>`)}
    </g>
    `;
  }

  function grainDefs() {
    return `
    <defs>
      <g id="pf-stalk" stroke-linecap="round">
        <path d="M0 0V-87" stroke="#985a22" stroke-width="5"/>
        <path d="M0 0V-86" stroke="#ffe897" stroke-width="3"/>
        <path d="M0 -24Q-20 -32 -12 -48M0 -11Q17 -22 13 -39" fill="#fff3ac"/>
        <path d="M0 -55Q-11 -64 0 -86Q11 -69 0 -55" fill="#fbbe33" stroke="#a76418" stroke-width="1.5"/>
        <path d="M0 -56L-5 -62M0 -66L-6 -72M0 -76L3 -80M0 -60L6 -66M0 -70L4 -74" stroke="#fff1a1" stroke-width="3"/>
      </g>
      <pattern id="pf-stubble" width="25" height="84" patternUnits="userSpaceOnUse" y="222">
        <path d="M6 80L2 65M13 80V62M20 80L23 65" stroke="#9e6129" stroke-width="6" stroke-linecap="round"/>
        <path d="M6 79L2 64M13 79V61M20 79L23 64" stroke="#ffdf77" stroke-width="4" stroke-linecap="round"/>
      </pattern>
    </defs>`;
  }
  function cart(maker) {
    return `
    <g class="pf-cart">
      <ellipse cx="46" cy="47" rx="119" ry="9" fill="#783d23" opacity=".62"/>
      <g class="pf-machine" stroke="#342e28" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
        <g transform="translate(82 21)">
          <g class="pf-small">
            <circle r="24" fill="#a16b3a"/>
            <circle r="17" fill="#fcb347"/>
            ${rotate(6, '<path d="M0 0V-16" stroke="#7f4e2c"/>')}
            <path d="M0 -21H6" stroke="#fff4ab"/>
            <circle r="7" fill="#e55138"/>
          </g>
        </g>
        <path d="M-61 -9L-70 -43L21 -45L61 -23L93 -6L93 8H-45Z" fill="${maker === "m" ? "#bf3a2a" : "#166063"}"/>
        <path d="M-53 -17H22L15 -40H-62Z" fill="${maker === "m" ? "#f87147" : "#369790"}" stroke="none"/>
        <path d="M-65 -43H19L56 -24H-63Z" fill="${maker === "m" ? "#ec563e" : "#2b9089"}"/>
        <path d="M-58 -36H16" stroke="#ffc362"/>
        <path d="M-55 -41L-65 -73M-64 -73H-35L-17 -41M-73 -73H-52" fill="none" stroke-width="8"/>
        <path d="M-73 -74H-52" stroke="#f68442"/>
        <path d="M17 -46L31 -67L42 -37" fill="#fac349"/>
        <path d="M-9 -46L-13 -79" stroke-width="6"/>
        <circle cx="-13" cy="-79" r="7" fill="#e65d42"/>
        <path d="M24 -15L86 0L125 -33" fill="none" stroke-width="15"/>
        <path d="M24 -16L86 -1L125 -34" fill="none" stroke="#ffbb34" stroke-width="8"/>
        <g class="pf-cut">
          <g transform="translate(119 -32)">
            <g class="pf-reel">
              <circle r="42" stroke="#753f29" stroke-width="8" fill="#f38a27" fill-opacity=".26"/>
              <circle r="42" stroke="#ffcb65" stroke-width="3" fill="none"/>
              ${rotate(6, `<path d="M0 0V-44M-6 -44H6" stroke-width="9"/><path d="M0 0V-44M-6 -44H6" stroke="${maker==='m'?'#e85a35':'#298f89'}" stroke-width="4"/>`)}
              <path d="M-7 -44H7" stroke="#fff4ab" stroke-width="6"/>
              <circle r="11" fill="#fdaf30"/><circle r="3" fill="#fff7d1" stroke="none"/>
            </g>
          </g>
          <path d="M59 2H145L180 -8L167 8L74 17Z" fill="#6ba6b7"/>
          <path d="M67 5H143L166 0" fill="none" stroke="#eaf9f4" stroke-width="3"/>
          <path d="M30 -4L111 -31" stroke-width="7"/>
        </g>
        <g class="pf-big">
          <circle r="45" fill="#364747"/><circle r="37" fill="${maker === "m" ? "#9c462b" : "#1d5e60"}"/>
          <circle r="33" fill="${maker === "m" ? "#813d2c" : "#2b7072"}" stroke="#ffd573" stroke-width="5"/>
          ${rotate(10, `<path d="M0 0V-33" stroke="${maker==='m'?'#ee9c3c':'#67cec0'}" stroke-width="6"/><path d="M-3 -39H3" stroke="#62716a" stroke-width="3"/>`)}
          <circle r="14" fill="#ed633d"/><circle r="7" fill="#fff6cc"/>
          <path d="M-5 -39H5" stroke="#fff6cc" stroke-width="5"/>
        </g>
        <path d="M-48 -16Q-32 -57 1 -53Q36 -52 47 -16L40 -14Q24 -48 1 -45Q-28 -44 -40 -11Z" fill="#ffb63d"/>
        <path d="M48 1H97" stroke-width="7"/>
        <g class="pf-crank">
          <path d="M0 0H72" stroke-width="10"/>
          <path d="M0 0H72" stroke="#f4b65b" stroke-width="5"/>
          <circle r="7" fill="#e45838" stroke-width="3"/><circle r="3" fill="#fff1b0" stroke="none"/>
          <circle cx="72" r="5" fill="#ffcf66" stroke-width="3"/>
        </g>
        <g class="pf-badge">
          <circle r="21" fill="${maker==='m'?'#a53b20':'#115b54'}" stroke="#fff9dc" stroke-width="3"/>
          <text y="9" text-anchor="middle" fill="#fffdf3" stroke="none" font-size="26" font-weight="850">${maker.toUpperCase()}</text>
        </g>
      </g>
    </g>`;
  }
  function landscape(id) {
    const hill = id === 'hill';
    // The two scenes have their own gradient, stalk, and clipping IDs.
    const scenery = `${panorama(hill)}${grainDefs()}
      <defs>
        <g id="pf-oats" stroke-linecap="round">
          <path d="M0 0Q-4 -80 2 -106M-2 -42L-12 -75M-1 -63L9 -90" fill="none" stroke="#996127" stroke-width="5"/>
          <path d="M0 0Q-4 -80 2 -106M-2 -42L-12 -75M-1 -63L9 -90" fill="none" stroke="#fff096" stroke-width="2.8"/>
          <path d="M0 -20Q9 -31 9 -52Q0 -46 0 -20M0 -28Q-12 -36 -11 -53Q-5 -54 0 -28" fill="#ffdd64"/>
          ${[[-12,-75,18],[9,-90,-18],[2,-104,-8],[-1,-88,15]].map(([x,y,a])=>`
            <path transform="translate(${x} ${y})rotate(${a})" d="M0 0Q12 4 5 18Q-1 16 0 0M0 0Q-5 3 -8 16Q-15 4 0 0" fill="#ffcd52" stroke="#ab641b" stroke-width="1.5"/>`).join('')}
        </g>
        <clipPath id="pf-sweep"><rect data-band x="366" y="115" width="444" height="196"/></clipPath>
        <clipPath id="pf-left"><rect data-trace x="366" y="262" width="0" height="47"/></clipPath>
      </defs>
      <g fill="#a9c74a">${row(43,i=>`<ellipse cx="${(i*227)%953}" cy="${374+(i*37)%86}" rx="6" ry="2.5"/>`)}</g>
      ${hill ? `<g class="pf-fall" opacity=".8" stroke="#e0faff" stroke-width="3" stroke-linecap="round">${row(89,i=>`<path d="M${(i*87)%975} ${((i*71)%324)-155}l-9 13"/>`)}</g>` : ''}
      <g clip-path="url(#pf-left)"><rect y="268" width="1000" height="40" fill="url(#pf-stubble)"/></g>
      <g clip-path="url(#pf-sweep)">
        <path d="M320 ${hill?264:225}H925V304H320" fill="${hill?'#ca7a1b':'#d28e25'}"/>
        ${row(3,b=>`<g class="pf-wind" style="--sway:${b*1.1+2}deg;--time:${1.4+b*.38}s">${row(36,i=>{
          const x=339+i*17+b*6,y=270+b*16;
          return `<use href="#pf-${hill?'stalk':'oats'}" transform="translate(${x} ${y})rotate(${(hill?-66:0)+(i*71%15)-7})scale(${1.13+(i%6)*.035-b*.13})"/>`;
        })}</g>`)}
      </g>`;
    return `<button type="button" class="pf-farm" data-farm="${id}">
      <svg class="pf-view" viewBox="90 -72 760 464" aria-hidden="true">
        ${scenery.replaceAll('pf-', 'pf-'+id+'-')}
        <g class="pf-pad">
          <ellipse cx="228" cy="296" rx="120" ry="20" fill="#613522" opacity=".35"/>
          <path d="M148 205V274Q148 291 165 291H300Q317 291 317 274V205Q317 184 297 184H168Q148 184 148 205Z"
            stroke-width="6" fill="#093b36" fill-opacity=".72" stroke="#fff9dc" stroke-dasharray="14 8"/>
          <g class="pf-down">
            <path d="M219 201H247V235H271L233 270L195 235H219Z" fill="#ffe17b" stroke="#143f35" stroke-width="6" stroke-linejoin="round"/>
          </g>
        </g>
        <g class="pf-move"></g>
        <g class="pf-chaff"></g>
        <g class="pf-guide">
          <path d="M-19 -18L0 0L-19 18M8 -18L27 0L8 18" fill="none" stroke="#163c35" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/>
          <path d="M-19 -18L0 0L-19 18M8 -18L27 0L8 18" fill="none" stroke="#fffae5" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
        </g>
      </svg>
      <span class="pf-sign">${crest(hill?'h':'m')}</span>
      <span class="pf-switch" aria-hidden="true">${arrows()}</span>
      <span class="pf-harvest" aria-hidden="true">${bouquet()}</span>
    </button>`;
  }
  // The repeated crop symbol pairs each field with its recommended machine.
  function crest(k){
    return `<svg class="pf-crest" viewBox="-45 -45 90 90" aria-hidden="true">
      <circle r="41" fill="#fff6ca" stroke="#684422" stroke-width="6"/>
      <circle r="35" fill="${k==='h'?'#216469':'#aa4323'}"/>
      ${k==='m'?`<g fill="none" stroke="#ffed96" stroke-width="4" stroke-linecap="round">
        <path d="M1 24L-1 -24M0 5L-13 -10M0 -6L11 -19M-1 -14L-12 -20"/>
        <g fill="#ffc352" stroke-width="2">
          ${[[-10,-19],[-14,-10],[11,-19],[0,-26],[14,-3]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 0Q-12 9 -5 16Q1 13 0 0Q10 12 6 16Q0 16 0 0"/>`).join('')}
        </g></g>`:`<g transform="translate(20 18)rotate(-63)" stroke="#ffec94" stroke-linecap="round">
          <path d="M0 0V-50M0 -8Q-12 -14 -11 -25M0 -14Q11 -20 11 -29" fill="none" stroke-width="4"/>
          <path d="M0 -16Q-15 -27 0 -52Q15 -27 0 -16" fill="#ffc148" stroke-width="2"/>
          <path d="M0 -21L-7 -26M0 -30L-7 -35M0 -28L8 -34M0 -37L6 -42" stroke-width="3"/>
        </g>`}
    </svg>`;
  }
  const arrows=()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 24A25 25 0 0 1 54 22M54 9V24H39M56 40A25 25 0 0 1 10 42M10 55V40H25" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  function bouquet(){
    return `<svg viewBox="0 0 130 140" aria-hidden="true">
      <g transform="translate(59 93)">
        ${row(7,i=>`<g transform="rotate(${(i-3)*11})">
          <path d="M0 31V-70" stroke="#875119" stroke-width="10" stroke-linecap="round"/>
          <path d="M0 31V-70" stroke="#ffd14c" stroke-width="6" stroke-linecap="round"/>
          <path d="M0 -33Q-18 -53 0 -83Q18 -53 0 -33Z" fill="#ffbf27" stroke="#7c4219" stroke-width="3"/>
          <path d="M0 -45L-7 -53M0 -57L-7 -65M0 -52L8 -61M0 -64L4 -70" stroke="#fff3a2" stroke-width="4" stroke-linecap="round"/>
        </g>`)}
        <path d="M-21 -12H21V5H-21Z" fill="#db4234" stroke="#7f2e21" stroke-width="3"/>
        <path d="M-18 -7H18" stroke="#ffa063" stroke-width="3"/>
      </g>
      <circle cx="97" cy="100" r="28" fill="#0c7456" stroke="#fff9d1" stroke-width="6"/>
      <path d="M83 99L94 111L112 89" fill="none" stroke="#fff9d1" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
    </svg>`;
  }
  const names=()=>({m:window.Trail.ui("McCormick"),h:window.Trail.ui("Hussey")});
  const fits={mill:'m',hill:'h'};
  const crop=()=>({mill:window.Trail.ui("Standing oats to leave loose"),hill:window.Trail.ui("Wheat flattened by a storm")});
  const farms=['mill','hill'];
  const other=k=>k==='m'?'h':'m';
  const unit=x=>Math.min(1,Math.max(0,x));
  const machine=k=>`<svg class="pf-mini" viewBox="-87 -97 285 166" aria-hidden="true">${cart(k)}</svg>`;
  const station=k=>`<button type="button" data-cart="${k}" class="pf-picker" aria-label="${names()[k]}">
      <span class="pf-tray">${machine(k)}${crest(k)}</span>
      <strong>${names()[k]}</strong></button>`;
  const hand=`<svg viewBox="0 0 70 82" aria-hidden="true"><path d="M22 44V12C22 0 36 0 36 12V32C41 24 48 27 49 34C53 29 59 32 60 39C65 36 69 43 67 52L61 70L58 79H21L17 69L4 53C-1 45 8 38 14 44L22 51Z" fill="#fff8d8" stroke="#123b37" stroke-width="5" stroke-linejoin="round"/></svg>`;

  window.rooms.crop=({root,data:d,save,done,sfx,leave})=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const find=s=>root.querySelector(s);
    d.order ||= Math.random()>.5?['m','h']:['h','m'];
    const reset=()=>{d.slot={mill:{k:'',p:0},hill:{k:'',p:0}}};
    if(!d.slot)reset();
    // In the advice task, a mismatch is a recommendation to reconsider
    // the pairing. It does not imply a historical jam on either farm.
    for(const id of farms)if(d.slot[id].k!==fits[id])d.slot[id].p=0;
    root.innerHTML=`<section class="pf-game">
      <div class="pf-world">
        <h1 class="pf-caption" aria-live="polite"></h1>
        ${farms.map(landscape).join('')}
      </div>
      <div class="pf-dock">
        <div class="pf-pieces">${d.order.map(station).join('')}</div>
        <div class="pf-win" hidden>
          <button type="button" class="pf-replay" data-pf="again" aria-label="${window.Trail.ui("Harvest again")}">${arrows()}</button>
          <button type="button" class="pf-next" data-pf="next">${window.Trail.ui("Next")} <svg viewBox="0 0 42 36" aria-hidden="true"><path d="M5 18H36M22 4L36 18L22 32" stroke="currentColor" fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        </div>
      </div>
      <span class="pf-hand" aria-hidden="true">${hand}</span>
      <span class="pf-floating" aria-hidden="true"></span>
      <div class="pf-burst" aria-hidden="true"></div>
    </section>`;
    const game=find('.pf-game'),hint=find('.pf-hand'),ghost=find('.pf-floating');
    const F={},C={},moving={};
    for(const id of farms){
      const f=find('[data-farm='+id+']');
      const el=q=>f.querySelector(q);
      F[id]={f,svg:el('.pf-view'),move:el('.pf-move'),guide:el('.pf-guide'),cut:el('[data-band]'),trace:el('[data-trace]'),particles:el('.pf-chaff')};
    }
    for(const k of d.order)C[k]=find('[data-cart='+k+']');
    let choice='',field='',drag,signal,raf=0,ended=false;
    const state=id=>d.slot[id];
    const fieldOf=k=>farms.find(id=>state(id).k===k);
    const wrong=id=>state(id).k&&state(id).k!==fits[id];
    const completed=id=>state(id).p===1;
    const won=()=>farms.every(completed);
    const available=id=>state(id).k&&!wrong(id)&&!completed(id);
    const present=k=>names()[k]||'';
    const clearHint=()=>{signal?.cancel();signal=null;hint.style.opacity=0};
    function cue(){
      clearHint();
      if(reduced.matches||ended||drag||won()||farms.some(id=>moving[id]))return;
      const under=farms.find(wrong),started=farms.find(available);
      let start,target,slide;
      if(choice){
        target=F[fits.mill===choice?'mill':'hill'].f;
      }else if(field){
        target=C[fits[field]];
      }else if(under){
        target=F[under].f.querySelector('.pf-switch');
      }else if(started){
        start=F[started].f;
        slide=true;
      }else{
        const id=farms.find(id=>!state(id).k);
        if(!id)return;
        start=C[fits[id]];target=F[id].f;
      }
      const area=game.getBoundingClientRect();
      const point=(el,x,y)=>{
        const b=el.getBoundingClientRect();
        return `translate(${b.left-area.left+b.width*x}px,${b.top-area.top+b.height*y}px)`;
      };
      const a=slide?point(start,.32+state(started).p*.43,.71):start?point(start,.45,.39):point(target,.5,.5);
      const b=slide?point(start,.82,.71):target.matches('.pf-farm')?point(target,.19,.68):a;
      signal=hint.animate([
        {offset:0,transform:a,opacity:0},{offset:.08,transform:a,opacity:1},
        {offset:.14,transform:a+' scale(.8)',opacity:1},{offset:.38,transform:b,opacity:1},
        {offset:.46,transform:b+' scale(.8)',opacity:1},{offset:.5,transform:b,opacity:0},
        {offset:1,transform:b,opacity:0}
      ],{delay:3100,duration:4500,iterations:Infinity,easing:'ease-in-out'});
    }
    function chips(id,x){
      if(reduced.matches)return;
      for(let j=0;j<4;j++){
        const bit=document.createElementNS('http://www.w3.org/2000/svg','path');
        bit.setAttribute('d',j%2?'M-4 0Q-5 -14 1 -18Q9 -9 5 0Z':'M-2 0V-22H2V0Z');
        bit.setAttribute('fill',j%2?'#ffcd38':'#fff394');
        bit.setAttribute('stroke','#a45a22');bit.setAttribute('stroke-width','1.6');
        F[id].particles.append(bit);
        const speed=Math.random()*80,dy=56+Math.random()*63;
        const pos=(u,y,r)=>`translate(${x+u}px,${y}px) rotate(${r}deg)`;
        const a=bit.animate([{transform:pos(0,245,0)},{transform:pos(-speed,245-dy,110),offset:.4},
          {transform:pos(-speed*2.35,300,340),opacity:.1}],{duration:480+Math.random()*200,easing:'ease-out'});
        a.onfinish=()=>bit.remove();
      }
    }
    function draw(id,animate=false){
      const {k,p}=state(id),view=F[id],edge=366+p*444;
      view.cut.setAttribute('x',edge);
      view.cut.setAttribute('width',444*(1-p));
      view.trace.setAttribute('width',444*p);
      if(view.k!==k){
        view.k=k;
        view.move.innerHTML=k?cart(k):'';
        view.turn=['.pf-big','.pf-small','.pf-reel'].map(q=>view.move.querySelector(q));
      }
      if(!k)return;
      const x=207+p*419;
      view.move.setAttribute('transform',`translate(${x} 259)`);
      view.turn.forEach((g,i)=>g.setAttribute('transform','rotate('+(x-207)*57.296/[45,24,31][i]+')'));
      view.guide.setAttribute('transform',`translate(${Math.min(800,edge+84)} 213)`);
      if(animate&&Math.floor(p*21)!==view.thresh){
        const n=view.thresh=Math.floor(p*21);
        chips(id,edge);
        if(n%4===2)sfx('grain');
      }else if(!animate)view.thresh=Math.floor(p*21);
    }
    function refresh(){
      for(const id of farms){
        const {k}=state(id),f=F[id].f;
        const action=completed(id)?'done':!k?'open':moving[id]?'rolling':wrong(id)?'swap':'sweep';
        f.dataset.phase=action;
        f.classList.toggle('pf-chosen',id===field);
        f.classList.toggle('pf-offer',!!choice&&(!k||wrong(id)));
        f.setAttribute('aria-label',crop()[id]+'. '+(action==='done'?present(k)+' · '+window.Trail.ui("Finished."):action==='swap'?window.Trail.ui("Try a swap.")+' '+present(other(k))+'.':
          !k?(choice?(window.Trail.ui("Send")+" ")+present(choice):window.Trail.ui("Choose this field.")):present(k)+' · '+window.Trail.ui("Move across the field.")));
        f.setAttribute('aria-pressed',String(field===id));
        draw(id);
      }
      for(const k of d.order){
        const id=fieldOf(k),b=C[k];
        b.setAttribute('aria-pressed',String(k===choice));
        b.classList.toggle('pf-away',Boolean(id));
        b.classList.toggle('pf-offer',Boolean(field)&&!id);
        b.disabled=!!id&&!wrong(id);
        b.setAttribute('aria-label',names()[k]+(id&&wrong(id)?' · '+window.Trail.ui("Swap reapers."):''));
      }
      const all=won();
      find('.pf-pieces').hidden=all;
      find('.pf-win').hidden=!all;
      const title=all?window.Trail.ui("Harvested!"):choice?window.Trail.ui("Pick a field"):field?window.Trail.ui("Pick a reaper"):farms.some(wrong)?window.Trail.ui("Swap reapers!"):
        farms.some(available)?window.Trail.ui("Sweep across!"):window.Trail.ui("Match the reapers");
      const caption=find('.pf-caption');
      if(caption.textContent!==title)caption.textContent=title;
      cue();
    }
    function reward(){
      sfx('success');
      const burst=find('.pf-burst');
      if(!reduced.matches)burst.innerHTML=row(46,i=>`<i style="left:${i*61%100}%;--pf-col:${['#fbe77c','#43d9bb','#fff2c0','#f47642'][i%4]};--pf-delay:${(i*137)%535}ms;--pf-x:${i%2?'-':''}${(i*47)%120}px"></i>`);
      if(game.contains(document.activeElement))find('.pf-next').focus({preventScroll:true});
    }
    function finish(id){
      delete moving[id];
      if(completed(id)&&!won())sfx('catch');
      save();refresh();
      if(won())reward();
    }
    function loop(t){
      raf=0;
      for(const id of farms){
        const job=moving[id];
        if(!job)continue;
        const u=reduced.matches?1:unit((t-job.at)/job.ms);
        state(id).p=u===1?job.to:job.from+(job.to-job.from)*u*u*(3-2*u);
        draw(id,true);
        if(u===1)finish(id);
      }
      if(farms.some(id=>moving[id]))raf=requestAnimationFrame(loop);
    }
    function roll(id,to){
      if(moving[id]?.to>=to||state(id).p>=to)return;
      const from=state(id).p;
      moving[id]={from,to,at:performance.now(),ms:320+(to-from)*1680};
      if(!raf)raf=requestAnimationFrame(loop);
    }
    function assign(id,k){
      if(!id||!k||completed(id)||available(id))return;
      const original=fieldOf(k),prev=state(id).k;
      if(original===id||original&&!wrong(original))return;
      const park=(i,m)=>{
        delete moving[i];d.slot[i]={k:m,p:0};
        if(m&&fits[i]===m)roll(i,.24);
      };
      if(original)park(original,prev);
      park(id,k);
      field=choice='';sfx('whoosh');
      save();refresh();
      if(game.contains(document.activeElement)&&!drag)F[id].f.focus({preventScroll:true});
    }
    function chooseCart(k){
      const id=fieldOf(k);
      if(id){
        if(wrong(id))assign(id,other(k));
        return;
      }
      if(field)return assign(field,k);
      const swap=farms.find(wrong);
      if(swap)return assign(swap,k);
      choice=choice===k?'':k;
      sfx('tap');refresh();
    }
    function chooseField(id){
      if(won()||completed(id))return;
      if(available(id)){
        roll(id,1);sfx('whoosh');refresh();return;
      }
      if(wrong(id))return assign(id,other(state(id).k));
      if(choice)return assign(id,choice);
      field=id===field?'':id;sfx('tap');refresh();
    }

    let ignoreClick=false;
    game.addEventListener('click',e=>{
      const button=e.target.closest('button');
      if(!button||button.disabled||ended||(ignoreClick&&e.detail>0))return;
      const {farm,cart:k,pf}=button.dataset;
      if(farm)return chooseField(farm);
      if(k)return chooseCart(k);
      if(pf==='next'&&won()){
        ended=true;
        return done({mill:'m',hill:'h',advice:{mill:'m',hill:'h'}});
      }
      if(pf==='again'){
        reset();d.order.reverse();
        find('.pf-pieces').append(C[d.order[1]]);
        find('.pf-burst').replaceChildren();field=choice='';
        save();refresh();C[d.order[0]].focus({preventScroll:true});sfx('paper');
      }
    });
    game.addEventListener('keydown',e=>{
      if(e.key==='Escape'){choice=field='';refresh();return}
      const item=e.target.closest('button');
      if(!item||!e.key.startsWith('Arrow'))return;
      const {farm:id,cart:k}=item.dataset;
      if(!id&&!k)return;
      e.preventDefault();
      if(id&&available(id)&&e.key==='ArrowRight'){
        roll(id,unit((moving[id]?.to??state(id).p)+.26));
        refresh();return;
      }
      if(k&&e.key==='ArrowUp'){
        chooseCart(k);
        F[farms.find(i=>!state(i).k)??'mill'].f.focus();
      }else if(id&&e.key==='ArrowDown'&&!won()){
        C[d.order.find(x=>!C[x].disabled)]?.focus();
      }else if(k)C[other(k)].focus();
      else F[id==='mill'?'hill':'mill'].f.focus();
    });
    const targetAt=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.pf-farm')?.dataset.farm;
    game.addEventListener('pointerdown',e=>{
      if(e.button!==0||drag)return;
      ignoreClick=false;
      const b=e.target.closest('button');
      if(!b||b.disabled)return;
      const {cart:k,farm:id}=b.dataset;
      if(!k&&(!id||!available(id)))return;
      clearHint();
      drag={x:e.clientX,y:e.clientY,b,k,id,n:e.pointerId};
      b.setPointerCapture(e.pointerId);
    });
    game.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.n)return;
      const {id,k,x,y}=drag;
      if(!drag.active&&Math.hypot(e.clientX-x,e.clientY-y)<6)return;
      if(!drag.active&&k){
        ghost.innerHTML=machine(k);ghost.style.display='block';
        choice=k;field='';refresh();sfx('tap');
      }
      drag.active=true;
      if(k){
        const border=game.getBoundingClientRect();
        ghost.style.transform=`translate(${e.clientX-border.left}px,${e.clientY-border.top}px) translate(-50%,-68%)`;
        const target=targetAt(e);
        for(const i of farms)F[i].f.classList.toggle('pf-over',target===i&&(!state(i).k||!!wrong(i)));
      }else if(available(id)){
        const rect=F[id].f.getBoundingClientRect();
        const to=unit(((e.clientX-rect.left)/rect.width-.286)/.525);
        if(to>state(id).p){
          delete moving[id];
          state(id).p=to;draw(id,true);
          if(to===1)finish(id);
        }
      }
    });
    function release(e){
      if(!drag||e.pointerId!==drag.n)return;
      const {id,k,active}=drag;
      ignoreClick=active;drag=null;
      ghost.style.display='none';
      for(const i of farms)F[i].f.classList.remove('pf-over');
      if(active&&e.type==='pointerup'){
        if(k)assign(targetAt(e),k);
        if(id&&available(id)&&state(id).p>=.8)roll(id,1);
      }
      if(active){save();refresh()}else cue();
    }
    game.addEventListener('pointerup',release);
    game.addEventListener('pointercancel',release);
    game.addEventListener('lostpointercapture',release);
    function size(){
      for(const id of farms){
        const {svg}=F[id],r=svg.getBoundingClientRect();
        if(!r.width)continue;
        const h=r.height*760/r.width;
        svg.setAttribute('viewBox',`90 ${Math.min(-8,(360-h)*.68)} 760 ${h}`);
      }
      cue();
    }
    const observer=new ResizeObserver(size);
    observer.observe(game);
    leave(()=>{
      ended=true;
      clearHint();observer.disconnect();
      if(raf)cancelAnimationFrame(raf);
    });
    refresh();size();
  };
})();
