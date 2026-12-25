/* 사이트 아이콘 — 폴더 이름(dir)별 48×48 그림. 없으면 기본 파일철 아이콘이 나옵니다.
   a: 진한 색 / t: 연한 색 / w: 흰색 / s: 진한 선 / l: 연한 선 / k: 흰 선 */
const HEART='M24 43C8 31 4 23 4 16A10.5 10.5 0 0 1 24 12A10.5 10.5 0 0 1 44 16C44 23 40 31 24 43Z';
const heart=(c,x,y,s)=>`<path class="${c}" transform="translate(${x} ${y}) scale(${s})" d="${HEART}"/>`;
const ICONS={
"default":'<path class="a" d="M4 12a3 3 0 0 1 3-3h12l5 6h17a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/>',
"room-4-u":heart('a',0,0,1)+'<path class="t" d="M24 12A10.5 10.5 0 0 1 44 16Q44 20 42 24H24ZM24 24V43Q11 33 6.500 24Z"/><path class="k" d="M24 11V44M4 24H44"/>',
"what-are-we":'<circle class="a" cx="12" cy="24" r="6.500"/><path class="a" d="M2 44a10 10 0 0 1 20 0z"/><circle class="t" cx="36" cy="24" r="6.500"/><path class="t" d="M26 44a10 10 0 0 1 20 0z"/><path class="s" d="M19.500 8a4.500 4.500 0 1 1 6.500 4c-1.600.8-2 1.700-2 3.500"/><circle class="a" cx="24" cy="21" r="2.200"/>',
"flora-file":'<path class="s" d="M24 28V45"/><path class="t" d="M25 42c1-8 7-11 14-10-1 7-6 11-14 10z"/>'+[0,72,144,216,288].map(r=>`<ellipse class="a" cx="24" cy="9.500" rx="6" ry="7.500" transform="rotate(${r} 24 18)"/>`).join('')+'<circle class="w" cx="24" cy="18" r="4.500"/>',
"echo-lab":'<path class="s" d="M7 30V23a17 17 0 0 1 34 0v7"/><rect class="a" x="3" y="26" width="9" height="16" rx="4"/><rect class="a" x="36" y="26" width="9" height="16" rx="4"/><path class="l" d="M18 28v8M24 22v20M30 28v8"/>',
"open-house":'<path class="t" d="M9 21L24 9l15 12v22H9z"/><path class="s" d="M4 23L24 6l20 17"/><path class="a" d="M20 43V31a4 4 0 0 1 8 0v12z"/>',
"handle-with-fear":'<path class="t" d="M9 18L6 4l12 6zM39 18l3-14-12 6z"/><path class="a" d="M7 44V23a17 17 0 0 1 34 0v21l-5.700-5-5.600 5-5.700-5-5.700 5-5.600-5z"/><circle class="w" cx="24" cy="20" r="7"/><circle class="a" cx="25" cy="21" r="3.200"/><path class="w" d="M15 30h18l-3 5-3-4-3 4-3-4-3 4z"/>',
"check-mate":'<rect class="t" x="7" y="8" width="34" height="37" rx="4"/><rect class="a" x="16" y="3" width="16" height="9" rx="3"/><path class="s" d="M13 22l3 3 5-6M13 34l3 3 5-6"/>'+heart('a',25,15,.3)+heart('a',25,27,.3),
"hold-me":'<path class="a" d="M7 8v17a17 17 0 0 0 34 0V8H30v17a6 6 0 0 1-12 0V8z"/><path class="t" d="M7 5h11v9H7zM30 5h11v9H30z"/>'+heart('a',18.700,5,.22),
"hands-off":'<path class="a" d="M14 27V12.500a2.800 2.800 0 0 1 5.600 0V8a2.800 2.800 0 0 1 5.600 0v2a2.800 2.800 0 0 1 5.600 0v5a2.800 2.800 0 0 1 5.600 0V32A13 13 0 0 1 24 45c-5 0-8-2-10.500-6L6 28.500a2.900 2.900 0 0 1 4.700-3.300z"/><path class="k" style="stroke-width:1.600" d="M19.600 12V24M25.200 10V24M30.800 14V24"/>',
"leaf-me-alone":'<path class="s" d="M24 36V46"/><path class="a" d="M24 2l4 5 5 1 1 5 4 3-1 5 2 5-4 4-1 5-6 1-4 3-4-3-6-1-1-5-4-4 2-5-1-5 4-3 1-5 5-1z"/><path class="k" d="M24 10V35M24 20l7-5M24 20l-7-5M24 29l8-5M24 29l-8-5"/>',
"no-comment":'<rect class="a" x="16.500" y="3" width="15" height="25" rx="7.500"/><path class="s" d="M10 21a14 14 0 0 0 28 0M24 35v8M16 44h16"/><path class="k" style="stroke-width:8" d="M7 6L41 40"/><path class="l" d="M7 6L41 40"/>',
"touch-and-go":'<path class="l" d="M12 20a11.500 11.500 0 1 1 23 0"/><path class="a" d="M20 18a3.600 3.600 0 0 1 7.200 0v9.500l10 2.500a4 4 0 0 1 3 4.600l-1.400 6.400a5 5 0 0 1-5 4H25a6 6 0 0 1-4.600-2.200L11.500 33a3.100 3.100 0 0 1 4.500-4.200l4 3.700z"/>',
"lift-me":heart('t',10.700,0,.55)+'<path class="s" d="M10 17l7 17M38 17l-7 17"/><circle class="a" cx="24" cy="28" r="5"/><path class="a" d="M16 45v-6a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v6z"/>',
"human-error":'<circle class="t" cx="19" cy="13" r="9"/><path class="t" d="M3 44a16 16 0 0 1 32 0z"/><path class="a" stroke="#fff" stroke-width="2.500" stroke-linejoin="round" d="M33 20l13 24H20z"/><path class="k" d="M33 29v6"/><circle class="w" cx="33" cy="39.500" r="1.800"/>',
"net-worth-it":'<circle class="t" cx="30" cy="28" r="16"/><circle class="a" cx="21" cy="20" r="17"/><path class="k" d="M11 13l4.500 14L21 14l5.500 13L31 13M9.500 19h23"/>',
"no-returns":'<rect class="t" x="5" y="16" width="38" height="28" rx="2"/><path class="a" d="M10 6h28l6 11H4z"/><path class="k" d="M24 6V17"/>'+heart('a',14.400,20,.4),
"happy-you-year":'<rect class="t" x="5" y="8" width="38" height="36" rx="4"/><path class="a" d="M5 18v-6a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4v6z"/><path class="s" d="M15 4v7M33 4v7"/><path class="a" d="M24 21l3 6.200 6.800.9-5 4.700 1.300 6.700-6.100-3.300-6.100 3.300 1.300-6.700-5-4.700 6.800-.9z"/>',
"unlocked":'<rect class="a" x="10" y="2" width="28" height="44" rx="6"/><rect class="w" x="13.500" y="6" width="21" height="36" rx="3"/><path class="s" d="M19 24v-5a5 5 0 0 1 9.500-2"/><rect class="a" x="16.500" y="23" width="15" height="12" rx="2.500"/><circle class="w" cx="24" cy="29" r="2"/>',
"flip-side-x":'<path class="a" d="M8 5h32a5 5 0 0 1 5 5v21a5 5 0 0 1-5 5H23l-10 9v-9H8a5 5 0 0 1-5-5V10a5 5 0 0 1 5-5z"/><path class="k" d="M21 12l-3 17M30 12l-3 17M14.500 17.500h19M13.500 24h19"/>',
"flip-side-insta":'<rect class="a" x="5" y="3" width="38" height="42" rx="4"/><rect class="w" x="9" y="7" width="30" height="25" rx="1.500"/><circle class="t" cx="31" cy="14" r="3.500"/><path class="t" d="M9 32l10-14 8 10 4-4 8 8z"/>'+heart('w',18.700,34,.22),
"last-call":'<path class="s" d="M33 20h5a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-5"/><path class="a" d="M8 15h26v26a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z"/><path class="k" d="M15.500 25v12M21 25v12M26.500 25v12"/><path class="t" d="M9 19a6 6 0 0 1-1-11.500A7 7 0 0 1 20 4.500a6.500 6.500 0 0 1 10.500 2A6.300 6.300 0 0 1 32 19z"/>',
"recap":'<path class="s" d="M10 12a18.500 18.500 0 1 1-4.500 14"/><path class="a" d="M5 4v13h13z"/><path class="a" d="M19.500 16.500v16a1.500 1.500 0 0 0 2.300 1.200l12-8a1.500 1.500 0 0 0 0-2.400l-12-8a1.500 1.500 0 0 0-2.300 1.200z"/>',
"love-recap":'<path class="s" d="M10 12a18.500 18.500 0 1 1-4.500 14"/><path class="a" d="M5 4v13h13z"/>'+heart('a',13,13.500,.46)
};
