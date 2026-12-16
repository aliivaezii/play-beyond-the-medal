window.rooms ||= {};
/* A toy interpretation of Hussey's account, p. 48. Geometry, forces, cart,
   gears and sounds belong to the game, not a reconstruction of a trial. */
(() => {
  'use strict';
  const n=(length,draw)=>Array.from({length},(_,i)=>draw(i)).join('');
  const around=(count,markup)=>n(count,i=>`<g transform="rotate(${360*i/count})">${markup}</g>`);
  const clamp=(x,low,high)=>Math.max(low,Math.min(x,high));
  const tau=Math.PI/180;
  function defs(){
    const colors={
      sky:['#299bd0','#79d7eb','#f6f7ce'],hill:['#b8dc70','#70b45d','#36875b'],
      soil:['#efd269','#efac53','#b5673d'],wood:['#f9b753','#d9772d','#9e481c'],
      rail:['#ffea94','#faba51','#e18427'],green:['#5ad0ad','#238978','#155359'],
      iron:['#e8efd9','#71868a','#3e4e53'],brass:['#ffef9a','#f7a425','#ae511c'],
      cloth:['#f45931','#c5292d','#9d1425'],straw:['#ffffae','#ffd14d','#f7a12d']
    };
    return `<defs>
      ${Object.entries(colors).map(([id,c])=>`<linearGradient id="wk-${id}" x2="0" y2="1">${c.map((v,i)=>`<stop offset="${i/2}" stop-color="${v}"/>`).join('')}</linearGradient>`).join('')}
      <radialGradient id="wk-ball" cx=".28" cy=".22" r=".8"><stop stop-color="#ffb57d"/><stop offset=".4" stop-color="#f3402e"/><stop offset=".83" stop-color="#c7132b"/><stop offset="1" stop-color="#830e23"/></radialGradient>
      <pattern id="wk-weave" width="36" height="22" patternUnits="userSpaceOnUse"><rect width="36" height="22" fill="#a45820"/>
        ${n(2,i=>`<path d="M${i*18-18} ${i*11+6}q10 -4 18 0t18 0t18 0" fill="none" stroke="#ec9e42" stroke-width="9"/><path d="M${i*18-18} ${i*11+3}q10 -4 18 0t18 0t18 0" fill="none" stroke="#ffd06a" stroke-width="3"/>`)}
      </pattern>
      <pattern id="wk-furrows" width="34" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(58)"><rect width="12" height="44" fill="#ffe986"/></pattern>
      <g id="wk-flower">${around(7,'<ellipse cy="-6" rx="3.6" ry="7" fill="#fffae5"/>')}<circle r="5" fill="#ed8829"/></g>
      <g id="wk-grass"><path d="M0 0q1 -16 -18 -29q8 17 6 26q0 -16 -24 -20q13 10 13 22h48q1 -15 12 -23q-19 6 -23 15q5 -27 13 -34q-19 7 -22 27q1 -20 -10 -40q-4 23 5 56" fill="url(#wk-hill)"/></g>
      <g id="wk-cloud"><path d="M-91 0q-4 -28 30 -28q5 -41 47 -25q38 -54 74 9q35 -5 39 24q32 -1 39 20z" fill="#fffbed"/><path d="M-70 9H54M71 9H90" stroke="#fffbea" stroke-width="5" stroke-linecap="round"/></g>
      <g id="wk-tree"><path d="M0 -8q-61 8 -34 -71q9 -62 35 -66q33 2 39 72q25 68 -40 65" fill="#176d59"/><path d="M-2 -143q-45 3 -43 100q6 43 40 14q33 -45 3 -114" fill="#409650"/><path d="M-11 -130q-19 6 -23 55q22 -16 23 -55" fill="#acd856"/><path d="M-22 -62l22 21l17 -37M0 -93V11" stroke="#704a36" fill="none" stroke-width="7" stroke-linecap="round"/></g>
      <g id="wk-bolt" stroke="#63371c" stroke-width="2.5"><circle cy="2" r="11" fill="#522e1b"/><circle r="10" fill="url(#wk-brass)"/><path d="M-4 4L4 -4" stroke-linecap="round"/></g>
      <g id="wk-gear" fill="url(#wk-brass)" stroke="#64351f" stroke-width="3">${around(12,'<path d="M-9 -34L-6 -46H6L9 -34Z"/>')}<circle r="36"/><circle r="24" fill="#99501f"/><circle r="19"/><use href="#wk-bolt"/></g>
      <g id="wk-wheel" stroke="#4a2d21" stroke-width="4">
        <circle cy="4" r="86" fill="#3c3540"/>
        <circle r="86" fill="url(#wk-iron)"/><circle r="79" fill="url(#wk-wood)"/>
        <circle r="64" fill="#4a2e24"/><circle r="56" fill="#875129"/>
        ${around(12,'<path d="M-9 0L-6 -64H6L9 0" fill="url(#wk-wood)"/><path d="M-5 -54V-28" stroke="#ffd07c" stroke-width="3"/><g transform="translate(0 -72)scale(.4)"><use href="#wk-bolt"/></g>')}
        <circle r="27" fill="url(#wk-green)"/><circle r="16" fill="url(#wk-brass)"/><use href="#wk-bolt"/>
        <path d="M-75 -29A80 80 0 0 1 -12 -79" fill="none" stroke="#fff1ba" stroke-width="3"/>
      </g>
      <g id="wk-drop"><path d="M0 -19C-28 15 -2 23 8 13Q23 3 0 -19" fill="#38c9ff" stroke="#186281" stroke-width="3"/><path d="M-6 7Q-9 1 -3 -5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
      <g id="wk-ear" stroke="#a95716" stroke-width="1.7" fill="url(#wk-straw)">
        <path d="M-69 0H44" stroke="#b65c19" stroke-width="5"/><path d="M-68 -1H26" stroke="#ffed96" stroke-width="2.5"/>
        ${n(4,i=>`<g transform="translate(${8+i*12})"><path d="M0 0Q5 -15 18 -11Q21 -1 0 0M0 0Q6 16 19 11Q16 0 0 0"/><path d="M9 -7l13 -3" stroke="#fff2a1" stroke-width="2"/></g>`)}
        <path d="M50 0q14 -13 25 0q-11 13 -25 0" fill="#ffe35e"/><path d="M73 0h8M56 -9l13 -4M56 9l13 3"/>
      </g>
      <g id="wk-star"><path d="M0 -24L7 -9L24 -7L12 5L15 22L0 14L-15 22L-12 5L-24 -7L-7 -9Z" stroke-linejoin="round" fill="url(#wk-brass)" stroke="#a75524" stroke-width="3"/><path d="M0 -17L-5 -5L-16 -5" stroke="#fff3ac" stroke-width="4" fill="none"/></g>
    </defs>`;
  }
  function world(){
    return `<rect x="-500" y="-400" width="2000" height="720" fill="url(#wk-sky)"/>
      <circle cx="839" cy="106" r="80" fill="#fff5a8" opacity=".32"/><circle cx="839" cy="106" r="55" fill="#ffdd60" stroke="#fff4af" stroke-width="7"/>
      <g fill="#fffbea" opacity=".82" class="wk-clouds"><use href="#wk-cloud" transform="translate(76 95)scale(.83)"/><use href="#wk-cloud" transform="translate(501 95)scale(.51)"/><use href="#wk-cloud" transform="translate(947 132)scale(.8)"/><use href="#wk-cloud" x="735" y="-62"/><use href="#wk-cloud" x="134" y="-117"/></g>
      <g stroke="#387985" stroke-width="4" stroke-linecap="round" fill="none"><path d="M295 114q9 -2 15 7q4 -11 15 -10M361 89q7 1 11 7q3 -7 11 -7M327 134q7 0 11 7q2 -7 10 -8"/></g>
      <path d="M-500 276Q-304 146 6 231T380 232Q657 117 829 208Q1098 80 1500 244V500H-500" fill="#7cbc9a"/>
      <defs><path id="wk-field" d="M-500 344Q-220 159 30 242Q282 399 533 250Q833 180 1042 275Q1290 175 1500 256V510H-500"/></defs><use href="#wk-field" fill="#badb64"/>
      <use href="#wk-field" fill="url(#wk-furrows)" style="opacity:.45"/>
      <path d="M-500 333Q-185 184 187 303Q365 262 555 294Q804 325 1002 249Q1280 174 1500 390V566H-500" fill="url(#wk-hill)"/>
      <g transform="translate(104 185)">
        <path d="M-33 84L-22 -4H22L31 84Z" fill="#fbe8b6" stroke="#80512f" stroke-width="3"/>
        <path d="M-32 -4Q-23 -37 0 -45Q28 -30 32 -4Z" fill="url(#wk-cloth)" stroke="#803529" stroke-width="4"/>
        <path d="M-8 84V60Q0 45 8 60V84" fill="#744529"/><rect x="-6" y="23" width="12" height="12" fill="#287479"/>
        <g class="wk-windmill">${around(4,'<path d="M0 0V-71M0 -72H16V-21H0" stroke="#82512b" stroke-width="4" fill="#fff8d0"/><path d="M1 -61H15M1 -50H15M1 -39H15M1 -29H15" stroke="#c08040" stroke-width="2"/>')}</g>
        <use href="#wk-bolt"/>
      </g>
      ${n(15,i=>`<use href="#wk-tree" transform="translate(${i*104-228} ${282+i%3*12}) scale(${.26+i%4*.11})"/>`)}
      <g transform="translate(884 277)" stroke="#774429" stroke-width="3"><path d="M-45 0V-47L0 -86L44 -47V0Z" fill="#d95a36"/><path d="M-54 -42L-1 -94L53 -42" fill="none" stroke-width="12"/><path d="M-54 -47L-1 -98L53 -47" fill="none" stroke="#ffad52" stroke-width="7"/><path d="M-18 0V-33H18V0M-18 0L18 -33M18 0L-18 -33" stroke="#ffdda5" stroke-width="5"/><circle cy="-56" r="9" fill="#276e74" stroke="#ffdda5" stroke-width="4"/></g>
      <path d="M-500 334Q85 226 467 349T1212 240L1500 321V623H-500" fill="#97ca51"/>
      <path d="M-500 423Q50 336 532 397Q1165 268 1500 359V650H-500" fill="#73ad4e"/>
      <g stroke="#965429" stroke-width="3" fill="#ebad60">
        <path d="M-300 324H1300V340H-300ZM-300 359H1300V375H-300Z"/>
        ${n(15,i=>`<path transform="translate(${i*105-228} 391)" d="M0 0V-86L12 -96L23 -86V4" />`)}
      </g>
      ${n(28,i=>`<use href="#wk-ear" transform="translate(${i<14?i*14-97:905+(i-14)*13} ${379+i%4*11}) rotate(${-101+i%6*5}) scale(.72)"/>`)}
      <path d="M-500 426Q60 373 447 418T1500 394V1050H-500" fill="url(#wk-soil)"/>
      ${n(37,i=>`<ellipse cx="${(i*137)%1220-110}" cy="${438+i%10*16}" rx="${6+i%6*4}" ry="${2+i%4}" fill="${i%2?'#fae895':'#ce8646'}"/>`)}
      <ellipse cx="512" cy="533" rx="473" ry="39" fill="#774620" opacity=".35"/>
      <path d="M-500 611Q-15 488 268 614T900 573Q1161 486 1500 600V1000H-500" fill="url(#wk-hill)"/>
      ${n(29,i=>`<g transform="translate(${i*65-305} ${560+Math.max(0,120-Math.abs(i*65-809)*.26)+i%4*15})"><use href="#wk-grass"/><use href="#wk-flower" x="13" y="-27"/> </g>`)}
    `;
  }

  // The taller mobile scene has space for foreground wheat below the cart.
  function meadow(){
    return `<g class="wk-meadow">
      <path d="M-50 757Q96 650 300 802Q419 869 610 784T1060 671V1040H-50" fill="#488b4d"/>
      <path d="M-50 735Q167 746 361 891Q455 953 674 862T1080 787V1050H-50" fill="#226b53"/>
      ${n(20,i=>`<g transform="translate(${i*57-34} ${770+i%4*29+Math.max(0,120-Math.abs(10-i)*13)})">
        <use href="#wk-ear" transform="rotate(${i<10? -78:-103})scale(1.19)"/>
        <use href="#wk-grass" transform="translate(0 11)scale(1.75)"/>
        <use href="#wk-flower" transform="translate(-23 -13)scale(1.5)"/>
      </g>`)}
    </g>`;
  }
  // A rounded glove pointing along the travel direction.
  const finger=`<path d="M-27 -17Q-21 -24 -8 -24H32Q46 -24 45 -13Q45 -3 32 -3H16Q25 2 17 10Q23 19 13 22Q14 31 1 32L-13 30Q-27 28 -32 18ZM-28 -18Q-24 -28 -15 -33Q0 -41 7 -33Q11 -27 1 -24" stroke-linejoin="round" fill="#fffdf1" stroke="#653928" stroke-width="4.3"/><path d="M5 -4H17M3 9H15M0 21H13" stroke="#ad7354" stroke-width="3" stroke-linecap="round"/><rect x="-48" y="-24" width="22" height="48" rx="7" fill="#40cbb5" stroke="#58382a" stroke-width="4"/><circle cx="-37" cy="12" r="4" fill="#fff4bc"/>`;
  function machine(){
    return `<g stroke="#502f22" stroke-width="5" stroke-linejoin="round">
        <path d="M112 408L146 358H180L207 409H592L649 383L706 407V459L662 476H117Z" fill="url(#wk-wood)"/>
        <path d="M110 397H715L735 417L713 443H111L90 418Z" fill="url(#wk-green)"/>
        <path d="M113 404H709" stroke="#a9e3ad" stroke-width="5"/>
        <path id="wk-piston" stroke="#423328" stroke-width="24" stroke-linecap="round"/>
        <path id="wk-chrome" stroke="#91aaa5" stroke-width="16" stroke-linecap="round"/>
        <path d="M466 440L600 378L613 408L501 475Z" fill="url(#wk-iron)"/>
        <circle cx="171" cy="363" r="26" fill="url(#wk-brass)"/>
      </g>
      <g transform="translate(205 469)"><g id="wk-wheel-a"><use href="#wk-wheel"/></g></g><g transform="translate(635 469)"><g id="wk-wheel-b"><use href="#wk-wheel"/></g></g>
      <g transform="translate(525 451)"><g id="wk-gear-a"><use href="#wk-gear"/></g></g>
      <g transform="translate(478 493)scale(.62)"><g id="wk-gear-b"><use href="#wk-gear"/></g></g>
      <g transform="translate(318 433)scale(.65)"><g id="wk-gear-c"><use href="#wk-gear"/></g></g>
      <g class="wk-guide" stroke-linecap="round" data-grip="end">
        <path d="M407 349H733" stroke="#26776a" stroke-width="12" opacity=".8"/>
        <path d="M410 349H717" stroke="#ffffc2" stroke-width="7" stroke-dasharray="14 14"/>
        <g transform="translate(696 266)">
          <g class="wk-lower"><path d="M-44 -14L-22 -35L0 -14L22 -35L44 -14L0 29Z" fill="#fff4af" stroke="#154d48" stroke-width="6"/><path d="M-44 27L-22 6L0 27L22 6L44 27L0 70Z" fill="#ffcb36" stroke="#154d48" stroke-width="6"/></g>
        </g>
      </g>
      <g id="wk-board">
        <path d="M-56 -2H537L556 19V31L542 47H-51L-62 34Z" fill="url(#wk-wood)" stroke="#4d3021" stroke-width="5"/>
        <path d="M-57 2H539L550 16H-55Z" fill="url(#wk-rail)" stroke="#783716" stroke-width="2.5"/>
        <path d="M-52 3H532" stroke="#fff1a7" stroke-width="4"/>
        <path d="M-52 20Q117 30 239 22T541 24M27 37Q120 28 227 38T489 32" stroke="#8b4721" fill="none" stroke-width="2"/>
        ${[0,134,283,448,522].map(x=>`<use href="#wk-bolt" x="${x}" y="27"/>`).join('')}
        <path d="M-49 -7V-62Q-49 -84 -28 -84H-10Q6 -84 6 -68V-9" fill="url(#wk-green)" stroke="#4d3021" stroke-width="5"/>
        <path d="M-55 -4H22V19Q22 38 6 39H-52Q-58 38 -58 17Z" fill="url(#wk-green)" stroke="#4d3021" stroke-width="4"/><use href="#wk-bolt" x="-14" y="12"/>
        <g class="wk-stall" pointer-events="none">
          <path id="wk-track" d="M133 26H311" stroke="#fff1ba" stroke-width="8" stroke-linecap="round" stroke-dasharray="9 13"/>
          <g id="wk-mark" stroke-linejoin="round" stroke-linecap="round">
            <path d="M0 -63V26" stroke="#651f19" stroke-width="10"/>
            <circle cy="-70" r="36" fill="#b73321" stroke="#fff8d5" stroke-width="7"/>
            <path d="M0 -89V-68M0 -52v1" stroke="#fff8d5" stroke-width="10"/>
          </g>
        </g>
        <path id="wk-spring" stroke="#4b352a" fill="none" stroke-width="8" stroke-linejoin="round"/>
        <path id="wk-coil" stroke="#e4deb2" fill="none" stroke-width="3" stroke-linejoin="round"/>
        <g id="wk-pad"><rect x="-7" y="-86" width="20" height="84" rx="8" fill="url(#wk-cloth)" stroke="#643121" stroke-width="4"/></g>
        <g class="wk-direction" transform="translate(270 -48)">
          <g class="wk-swiper" stroke="#153c37" stroke-width="5" stroke-linejoin="round" fill="#fff5c3">
            <path d="M-4 -9H54V-28L95 0L54 28V9H-4Z"/><path d="M104 -26L137 0L104 26L104 9L115 0L104 -9Z" fill="#ffda54"/>
          </g>
        </g>
      </g>
      <g transform="translate(419 487)">
        <path d="M-109 13V-51Q-109 -98 -27 -100H27Q109 -98 109 -51V13L91 36H-91Z" fill="url(#wk-green)" stroke="#543324" stroke-width="5"/>
        <path d="M-86 -36Q-8 -135 86 -36" stroke="#0a4142" fill="none" stroke-width="21" stroke-linecap="round"/>
        <path d="M-86 -36Q-8 -135 86 -36" stroke="#ffd573" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 17"/>
        <path d="M-87 13L-23 13M87 13H23" stroke="#abd3a4" stroke-width="4"/>
        ${[-55,0,55].map((deg,i)=>`<g transform="rotate(${deg}) translate(0 -82)"><circle r="13" fill="#254642" stroke="#ffd075" stroke-width="4" /><circle r="5" fill="#fffadf"/></g>`).join('')}
        <g id="wk-stick">
          <rect x="-10" y="-88" width="20" height="86" rx="6" stroke="#593226" fill="url(#wk-brass)" stroke-width="5"/>
          <path d="M-4 -61V-11" stroke="#ffe89a" stroke-width="5"/>
          <g transform="translate(0 -82)">
            <circle class="wk-red-ring" r="39" fill="#fff28f" stroke="#fffde7" stroke-width="5"/>
            <circle r="32" fill="url(#wk-ball)" stroke="#652f26" stroke-width="4"/>
            <path d="M-18 -9Q-14 -20 -6 -19" stroke="#ffedd1" stroke-width="6" stroke-linecap="round" fill="none"/>
          </g>
        </g>
        <circle r="23" fill="url(#wk-brass)" stroke="#55381f" stroke-width="5"/><use href="#wk-bolt"/>
        <g class="wk-guide" transform="translate(-8 63)"><path d="M-44 -9H23V-22L50 0L23 22V10H-44Z" fill="#ffdb4f" stroke="#154d48" stroke-width="5" stroke-linejoin="round"/></g>
        <rect data-grip="lever" x="-117" y="-113" width="234" height="156" fill="transparent"/>
      </g>
      <g id="wk-basket-back">
        <ellipse cx="842" cy="536" rx="129" ry="25" fill="#643622" opacity=".4"/>
        <path d="M730 400Q706 228 839 227Q963 226 958 405" stroke="#80491d" stroke-width="22" fill="none"/>
        <path d="M730 400Q706 228 839 227Q963 226 958 405" stroke="#ffcd69" stroke-width="13" stroke-dasharray="14 3" fill="none"/>
        <ellipse cx="840" cy="390" rx="125" ry="33" fill="#693b25" stroke="#7b3b1a" stroke-width="8"/>
        <ellipse cx="840" cy="391" rx="122" ry="33" fill="none" stroke="#ffcf60" stroke-width="11"/>
        <g transform="translate(839 305)" class="wk-basket-mark"><circle r="53" fill="#f1ffe2" stroke="#174c45" stroke-width="5" opacity=".86"/><use href="#wk-ear" transform="rotate(-45)scale(.64)"/><use href="#wk-ear" transform="rotate(-75)scale(.6)"/></g>
      </g>
      <g id="wk-cargo"><g id="wk-sheaf">
        <ellipse rx="101" ry="50" fill="#ffcb38" class="wk-sheaf-glow" stroke="#fff8b6" stroke-width="10"/>
        <g fill="#e69a27" stroke="#7e3b18" stroke-width="7" stroke-linejoin="round"><path d="M-86 -38L-22 -25Q50 -46 85 -30L98 0L75 35L-20 27L-87 35Z"/></g>
        ${n(7,i=>`<use href="#wk-ear" transform="translate(${8+i%3*7} ${(i-3)*8.8}) rotate(${(i-3)*2.7})scale(1.13)"/>`)}
        <path d="M-26 -34Q-37 -2 -25 32L-1 35Q-10 -1 0 -33Z" fill="url(#wk-cloth)" stroke="#692923" stroke-width="4"/>
        <path d="M-19 -30Q-27 0 -17 30" fill="none" stroke="#ff9b48" stroke-width="4"/>
        <g id="wk-wet"><use href="#wk-drop" transform="translate(-32 -76) scale(.8)"/><use href="#wk-drop" x="6" y="-90"/><use href="#wk-drop" transform="translate(43 -67) scale(.68)"/></g>
        <g class="wk-tangle" pointer-events="none">
          ${n(8,i=>`<use href="#wk-ear" transform="translate(${-35+i*10} ${-35-(i%3)*9}) rotate(${-42+i*11})scale(1.02)"/>`)}
        </g>
      </g></g>
      <g id="wk-basket-front">
        <path d="M721 397Q832 428 960 397L929 511Q917 546 840 546Q757 546 750 520Z" fill="url(#wk-weave)" stroke="#663217" stroke-width="6"/>
        <path d="M722 406Q831 434 959 406L952 438Q838 462 730 438Z" fill="#a84f20" opacity=".55"/>
        <path d="M719 388Q835 419 961 388Q977 389 970 411Q869 448 716 413Q703 392 719 388Z" fill="url(#wk-rail)" stroke="#713914" stroke-width="5"/>
        <path d="M724 394Q846 422 955 395" fill="none" stroke="#fff5a2" stroke-width="5"/>
        <circle cx="841" cy="465" r="40" fill="url(#wk-green)" stroke="#63391d" stroke-width="5"/>
        <path class="wk-basket-mark" d="M823 455L841 474L860 455" stroke-linecap="round" stroke-linejoin="round" stroke="#fff5b4" stroke-width="10" fill="none"/>
        <path class="wk-check" d="M822 465L836 479L862 451" stroke-linecap="round" stroke-linejoin="round" stroke="#fff5b4" stroke-width="10" fill="none"/>
      </g>
      <rect x="725" y="249" width="237" height="286" rx="82" data-grip="wheat" fill="transparent"/>
      <g id="wk-bits" pointer-events="none"></g>
      <g id="wk-hand" pointer-events="none"><g class="wk-touch">${finger}</g></g>
      <g id="wk-swipe-zone" data-grip="wheat" fill="transparent"><rect x="20" y="-118" width="284" height="130" rx="32"/><rect x="160" y="-81" width="286" height="107" rx="28"/><rect data-grip="end" x="431" y="-49" width="143" height="107" rx="42"/></g>
    `;
  }

  function controls(){
    const labels=[window.Trail.ui("Raise the platform"),window.Trail.ui("Lower the platform halfway"),window.Trail.ui("Make the platform level")];
    return `<div class="wk-buttons">
      <div role="group" aria-label="${window.Trail.ui("Platform angle")}" class="wk-levels">${labels.map((t,i)=>`<button type="button" aria-label="${t}" data-tilt="${i}" title="${t}">
        <svg viewBox="0 0 100 74" aria-hidden="true">
          <path d="M8 62H92" stroke="currentColor" stroke-width="5" stroke-dasharray="6 6" stroke-linecap="round"/>
          <g transform="translate(15 48) rotate(${-32+i*16})"><rect y="-5" x="-4" width="79" height="13" rx="4" fill="#ec9748" stroke="#57321b" stroke-width="4"/><circle cx="4" cy="-1" r="13" fill="#f74036" stroke="#702918" stroke-width="4"/><ellipse cx="1" cy="-6" rx="5" ry="3" fill="#ffc892"/></g>
        </svg></button>`).join('')}</div>
      <button type="button" data-wk="push" aria-label="${window.Trail.ui("Push the wheat")}" title="${window.Trail.ui("Push the wheat")}"><svg viewBox="0 0 142 75" aria-hidden="true"><g transform="translate(48 38)scale(.86)">${finger}</g>
      <path d="M97 19L114 37L97 55M119 19L136 37L119 55" stroke="#143f39" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></button></div>`;
  }

  window.rooms.workshop=ctx=>{
    const {root,data:s,save,sfx,done,leave}=ctx;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q=sel=>root.querySelector(sel);
    if(![0,1,2].includes(s.level))s.level=0;
    s.tries ||= 0;s.moves ||= 0;
    // A previous workbench save may contain a tilt but no completed push.
    s.stall ||= s.hint==='tilt'&&s.tries ? 311 : 0;
    if(!s.stall)s.level=0;
    root.innerHTML=`<section class="wk-game" aria-labelledby="wk-task">
        <div class="wk-land"><svg class="wk-scene" viewBox="0 0 1000 604" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${defs()}${world()}${meadow()}${machine()}</svg></div>
        <div class="wk-head"><span class="wk-brand"><img src="art/hussey.webp" alt=""> ${window.Trail.ui("Hussey’s idea")}</span><h1 id="wk-task" role="status"></h1></div>
        ${controls()}
      </section>`;
    const room=q('.wk-game'),svg=q('.wk-scene'),task=q('#wk-task');
    const els={};
    svg.querySelectorAll('[id]').forEach(el=>els[el.id.slice(3)]=el);
    const turn=(k,t)=>els[k].setAttribute('transform',t);
    const buttons=Array.from(root.querySelectorAll('.wk-buttons button'));
    const start=133,deck=541;
    let hint,busy=false,frame,closed=false,grab=null,tx=s.level,angle;
    let burstFrame;
    function state(mode){
      hint=mode;room.dataset.action=mode;
      const locking=mode==='roll'||mode==='win';
      room.dataset.blocked=String(Boolean(s.stall)&&mode!=='win');
      room.dataset.ready=String(Boolean(s.stall)&&s.level===2);
      if(s.stall){
        turn('mark',`translate(${s.stall} 0)`);
        els.track.setAttribute('d',`M133 26H${s.stall}`);
      }
      buttons.forEach(b=>{
        if('tilt' in b.dataset)b.setAttribute('aria-pressed',String(+b.dataset.tilt===s.level));
        b.disabled=locking||('tilt' in b.dataset&&!s.stall);
      });
      const ui=window.Trail.ui;
      const prompt={push:ui(s.stall?"Push again!":"Push the wheat!"),tilt:ui("Lower the platform"),win:ui("Jam cleared!")}[mode];
      if(prompt){
        task.replaceChildren();
        if(mode==='tilt'){
          const status=document.createElement('span');
          status.className='wk-blocked';status.textContent=ui("Jammed!");
          task.append(status,' ');
        }
        task.append(prompt);
      }
      if(mode==='push'||mode==='tilt'){s.hint=mode;save()}
    }
    function position(c){
      tx=c;angle=-20+c*10;
      const a=angle*tau,x=160+448*Math.cos(a)-27*Math.sin(a),y=350+448*Math.sin(a)+27*Math.cos(a);
      const board=`translate(160 350) rotate(${angle})`;
      turn('board',board);turn('swipe-zone',board);
      const link=`M581 417L${x} ${y}`;
      els.piston.setAttribute('d',link);els.chrome.setAttribute('d',link);
      turn('stick',`rotate(${-55+c*55})`);
      turn('gear-a',`rotate(${-107*c})`);turn('gear-b',`rotate(${171*c})`);turn('gear-c',`rotate(${131*c})`);
      cargo(start);
    }
    function cargo(d,spin=0,bounce=0){
      const offset=clamp((d-start)*.46,0,45);
      const coil=`M-8 -43`+n(8,i=>`L${-8+(40+offset)*(i+1)/8} ${-44+(i%2?-13:13)}`);
      els.spring.setAttribute('d',coil);els.coil.setAttribute('d',coil);
      turn('pad',`translate(${32+offset})`);
      turn('cargo',`translate(160 350) rotate(${angle}) translate(${d} ${-48-bounce}) rotate(${spin})`);
      turn('wheel-a',`rotate(${bounce*.46})`);turn('wheel-b',`rotate(${bounce*.46})`);
      hand();
    }
    function hand(){
      if(hint==='tilt'){
        const b=(-55+tx*55)*tau;
        turn('hand',`translate(${419+82*Math.sin(b)-46} ${487-82*Math.cos(b)+46})rotate(-36)`);
      }else turn('hand',`translate(160 350)rotate(${angle})translate(38 -45)`);
    }
    function animate(ms,fn,after){
      cancelAnimationFrame(frame);
      let first,last;
      const tick=time=>{
        if(closed)return;
        if(first===undefined)first=time;
        // The basket must not advance the tour while a visitor is leaving
        // feedback or looking at the original document.
        if(document.querySelector('dialog[open]')){
          first+=time-(last??time);last=time;
          frame=requestAnimationFrame(tick);
          return;
        }
        last=time;
        const p=Math.min(1,(time-first)/ms);
        fn(p);
        if(p<1)frame=requestAnimationFrame(tick);
        else after?.();
      };
      frame=requestAnimationFrame(tick);
    }
    function burst(x,y,win){
      cancelAnimationFrame(burstFrame);
      if(reduced)return;
      const bits=els.bits;
      bits.innerHTML=n(win?34:14,i=>`<g>${win&&i%3===0?'<use href="#wk-star" transform="scale(.67)"/>':i%4?'<ellipse rx="11" ry="5" fill="#ffda3a" stroke="#ae641d" stroke-width="2"/>':'<use href="#wk-drop" transform="scale(.68)"/>'}</g>`);
      let first;
      const rain=t=>{
        if(closed)return;
        first??=t;
        const p=(t-first)/(win?1070:610);
        Array.from(bits.children).forEach((b,i)=>{
          const dx=Math.cos(i*2.39)*(win?245:112),dy=(win?340:96)*(.42+i%5*.14);
          b.setAttribute('transform',`translate(${x+dx*p} ${y-3.1*dy*p+3.45*dy*p*p}) rotate(${i*39+430*p}) scale(${Math.min(1,(1-p)*3.1)})`);
        });
        if(p<1)burstFrame=requestAnimationFrame(rain);else bits.replaceChildren();
      };
      burstFrame=requestAnimationFrame(rain);
    }
    function tilt(next){
      if(busy||closed||grab||!s.stall)return;
      const before=tx;
      s.level=clamp(next,0,2);s.moves++;
      state('moving');sfx('grain');
      animate(reduced?80:290,p=>position(before+(s.level-before)*(1-Math.pow(1-p,3))),()=>{
        position(s.level);
        state(s.level===2?'push':'tilt');hand();
        sfx(s.level===2?'chime':'tap');
      });
      save();
    }
    const limit=()=>[311,433,deck][s.level];
    function shove(d=start){
      if(busy||closed||grab)return;
      busy=true;s.tries++;save();
      position(s.level);
      state('roll');sfx('grain');
      const end=limit(),flat=s.level===2;
      // The same impulse loses momentum as the deck rises. Swipes are
      // limited by that resistance, so a forceful gesture is never required.
      const duration=flat?.72:.62;
      const time=clamp((end-d)/(end-start),.18,1);
      animate(reduced?210:duration*time*1000,p=>{
        const progress=flat?1.27*p-.27*p*p:2*p-p*p;
        cargo(d+(end-d)*progress,4*Math.sin(5*p),3*Math.sin(p*8));
      },()=>{
        if(flat)return catchBundle();
        const a=tau*angle;
        burst(160+end*Math.cos(a)+54*Math.sin(a),350+end*Math.sin(a)-54*Math.cos(a),false);
        sfx('jam');
        animate(reduced?230:720,p=>{
          const u=clamp((p-.18)/.82,0,1);
          cargo(end-(end-start)*u*u,5*Math.sin(29*p)*(1-p),2*Math.sin(11*p));
        },()=>{
          s.stall=end;busy=false;
          state('tilt');cargo(start);
        });
      });
    }
    function catchBundle(){
      sfx('whoosh');
      animate(reduced?155:435,p=>{
        cargo(start);
        turn('cargo',`translate(${701+139*p} ${302+105*p*p})rotate(${12*p})`);
        els.wet.style.opacity=String(1-p);
      },()=>{
        state('win');sfx('success');burst(840,395,true);
        animate(reduced?715:1190,p=>{
          const bounce=reduced?0:Math.sin(p*Math.PI*4)*Math.exp(-5*p);
          const tag=`translate(0 ${26*bounce})`;
          turn('basket-front',tag);turn('basket-back',tag);
          turn('cargo',`translate(840 ${407+50*bounce}) rotate(${12-12*p})`);
        },()=>done({model:true,wet:true,level:true,tries:s.tries,moves:s.moves}));
      });
    }
    const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    svg.onpointerdown=e=>{
      const grip=e.target.closest('[data-grip]')?.dataset.grip;
      if(!grip||busy||grab||!e.isPrimary||e.button!==0)return;
      if(!s.stall&&grip!=='wheat')return;
      cancelAnimationFrame(frame);
      position(s.level);
      const p=point(e);
      grab={id:e.pointerId,x:p.x,y:p.y,d:start,grip,level:s.level,drag:false};
      state('drag');svg.setPointerCapture(e.pointerId);
    };
    svg.onpointermove=e=>{
      if(!grab||e.pointerId!==grab.id)return;
      const p=point(e),dx=p.x-grab.x,dy=p.y-grab.y;
      if(Math.hypot(dx,dy)>13)grab.drag=true;
      if(grab.grip==='lever'||grab.grip==='end'){
        const old=Math.round(tx);
        const shift=grab.grip==='end'?dy/85:(Math.abs(dy)>Math.abs(dx)?dy:dx)/66;
        position(clamp(grab.level+shift,0,2));
        if(Math.round(tx)!==old)sfx('tap');
      }else{
        grab.d=clamp(start+dx*Math.cos(angle*tau)+dy*Math.sin(angle*tau),start,limit()-14);
        cargo(grab.d);
      }
    };
    svg.onpointerup=e=>{
      if(!grab||e.pointerId!==grab.id)return;
      const action=grab;grab=null;
      if(action.grip==='lever'||action.grip==='end')return tilt(action.drag?Math.round(tx):(s.level+1)%3);
      shove(action.d);
    };
    svg.onlostpointercapture=svg.onpointercancel=()=>{
      if(grab){grab=null;state(s.hint||'push');position(s.level)}
    };
    q('[data-wk="push"]').onclick=()=>shove();
    buttons.filter(b=>'tilt' in b.dataset).forEach(b=>b.onclick=()=>tilt(+b.dataset.tilt));
    const key=e=>{
      if(!room.isConnected||!root.contains(e.target)||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
      if(['ArrowRight','ArrowDown','ArrowUp','ArrowLeft'].includes(e.key)){
        e.preventDefault();tilt(s.level+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1));
      }else if(e.key===' '&&!e.target.closest('button')){e.preventDefault();shove()}
    };
    root.addEventListener('keydown',key);
    const fit=()=>{
      const aspect=svg.clientWidth/svg.clientHeight;
      if(!aspect)return;
      const w=Math.max(1000,595*aspect),h=w/aspect;
      svg.setAttribute('viewBox',`${500-w/2} ${(595-h)/2} ${w} ${h}`);
    };
    const observer=new ResizeObserver(fit);observer.observe(svg);fit();
    state(s.stall&&s.level!==2?'tilt':'push');position(s.level);
    leave(()=>{
      closed=true;observer.disconnect();
      cancelAnimationFrame(frame);cancelAnimationFrame(burstFrame);
      root.removeEventListener('keydown',key);
    });
  };
})();
