'use strict';
const groups = ['All setups','Breakout','Episodic pivot','Parabolic short','Parabolic long','Failed breakout','Community'];
const cases = [
 {ticker:'TSLA', year:'2020', type:1, start:1, end:2, paired:true, note:'Find the upper edge of the consolidation. Where does the range start getting tighter?'},
 {ticker:'MNKD', year:'2013', type:1, start:3, end:4, paired:true, note:'Mark the highs of the base and look at how the lows evolve before price leaves the range.'},
 {ticker:'TASR', aka:'AAXN AXON', year:'2004', type:1, start:5, end:6, paired:true, note:'TASER International, later Axon. Compare the size of the prior run with the range immediately before the break.'},
 {ticker:'NVDA', year:'2016–2017', type:2, start:7, end:8, note:'Compare the three marked gaps. What distinguishes an earnings gap that holds from one that fades?'},
 {ticker:'FSLR', year:'2007', type:2, start:9, end:10, note:'Look for the gap out of the prior range. Compare the gap-day volume with the surrounding sessions.'},
 {ticker:'BB', aka:'BBRY RIMM BlackBerry', year:'2004', type:2, start:11, end:12, note:'BlackBerry was then Research In Motion (RIMM). Mark the prior range before comparing it with the gap and follow-through.'},
 {ticker:'LAZR', year:'2020', type:3, start:13, end:15, note:'Compare the steepest part of the daily run with how momentum changes in the intraday sequence.'},
 {ticker:'AIG', year:'2009', type:3, start:16, end:18, note:'Look for where the daily advance accelerates, then compare that with the first loss of momentum on the intraday chart.'},
 {ticker:'AMTD', aka:'Ameritrade', year:'1999', type:3, start:19, end:20, note:'This is historical Ameritrade. Look at the shape of the final advance and the first sign the move could no longer hold.'},
 {ticker:'GBTC', year:'2017', type:4, start:21, end:23, note:'Study the reversal after a steep selloff. What would distinguish an actual turn from a brief bounce?'}
];
cases.push(...[{"ticker": "MU", "year": "2026", "type": 5, "start": "mu-2026-09-04-setup.svg", "end": "mu-2026-09-04-outcome.svg", "note": "A short shelf formed after a strong run. Did the first close over the shelf have enough follow-through?", "date": "2026-09-04", "source": "https://stockanalysis.com/stocks/mu/history/", "resolution": "Sep 4: closed at $1,016.59, above the $989.96 pivot, on 1.3× its prior 20-session average volume. Sep 10: first close back below the pivot, at $977.41, 3 sessions later."}, {"ticker": "AMD", "year": "2026", "type": 5, "start": "amd-2026-10-06-setup.svg", "end": "amd-2026-10-06-outcome.svg", "note": "A strong prior run met a relatively wide shelf. Compare the size of the breakout close with the size of the base.", "date": "2026-10-06", "source": "https://stockanalysis.com/stocks/amd/history/", "resolution": "Oct 6: closed at $649.42, above the $645.46 pivot, on 1.1× its prior 20-session average volume. Oct 8: first close back below the pivot, at $620.68, 2 sessions later."}, {"ticker": "PLTR", "year": "2026", "type": 5, "start": "pltr-2026-10-09-setup.svg", "end": "pltr-2026-10-09-outcome.svg", "note": "A strong-volume push cleared the shelf. Watch whether the next closes can hold above the breakout level.", "date": "2026-10-09", "source": "https://stockanalysis.com/stocks/pltr/history/", "resolution": "Oct 9: closed at $209.05, above the $204.44 pivot, on 1.6× its prior 20-session average volume. Oct 14: first close back below the pivot, at $200.97, 3 sessions later."}, {"ticker": "TSLA", "year": "2026", "type": 5, "start": "tsla-2026-12-01-setup.svg", "end": "tsla-2026-12-01-outcome.svg", "note": "Price pushed above the shelf and held there briefly. Mark the line where a close would put price back in the range.", "date": "2026-12-01", "source": "https://stockanalysis.com/stocks/tsla/history/", "resolution": "Dec 1: closed at $424.46, above the $417.00 pivot, on 1.0× its prior 20-session average volume. Dec 4: first close back below the pivot, at $410.65, 3 sessions later."}]);
cases.push(...[{"ticker": "HOOD", "year": "2026", "type": 5, "start": "hood-2026-08-25-setup.svg", "end": "hood-2026-08-25-outcome.svg", "note": "Compare the swing into the pivot with the width of the shelf. Was the range tight enough to make the break meaningful?", "date": "2026-08-25", "source": "https://stockanalysis.com/stocks/hood/history/", "resolution": "Aug 25: closed at $112.09, above the $109.71 pivot, on 1.2× its prior 20-session average volume. Aug 26: first close back below the pivot, at $108.54, 1 session later."}, {"ticker": "VRT", "year": "2026", "type": 5, "start": "vrt-2026-09-08-setup.svg", "end": "vrt-2026-09-08-outcome.svg", "note": "The stock had already tested the upper end of the shelf. Watch what happens after this second push above it.", "date": "2026-09-08", "source": "https://stockanalysis.com/stocks/vrt/history/", "resolution": "Sep 8: closed at $290.83, above the $280.99 pivot, on 1.2× its prior 20-session average volume. Sep 9: first close back below the pivot, at $262.89, 1 session later."}, {"ticker": "COIN", "year": "2026", "type": 5, "start": "coin-2026-09-21-setup.svg", "end": "coin-2026-09-21-outcome.svg", "note": "This shelf looks wide relative to the size of the break. Compare the breakout candle with the earlier swings.", "date": "2026-09-21", "source": "https://stockanalysis.com/stocks/coin/history/", "resolution": "Sep 21: closed at $201.05, above the $196.21 pivot, on 1.3× its prior 20-session average volume. Sep 25: first close back below the pivot, at $195.11, 4 sessions later."}, {"ticker": "QCOM", "year": "2026", "type": 5, "start": "qcom-2026-09-25-setup.svg", "end": "qcom-2026-09-25-outcome.svg", "note": "Price made another high for the range. Did it hold the breakout level into the next session?", "date": "2026-09-25", "source": "https://stockanalysis.com/stocks/qcom/history/", "resolution": "Sep 25: closed at $201.97, above the $199.61 pivot, on 1.2× its prior 20-session average volume. Sep 28: first close back below the pivot, at $187.48, 1 session later."}, {"ticker": "HPE", "year": "2026", "type": 5, "start": "hpe-2026-10-07-setup.svg", "end": "hpe-2026-10-07-outcome.svg", "note": "The prior run was steep. Examine how far price had extended before it tested the pivot.", "date": "2026-10-07", "source": "https://stockanalysis.com/stocks/hpe/history/", "resolution": "Oct 7: closed at $72.09, above the $71.22 pivot, on 1.2× its prior 20-session average volume. Oct 8: first close back below the pivot, at $71.00, 1 session later."}, {"ticker": "ISRG", "year": "2026", "type": 5, "start": "isrg-2026-10-20-setup.svg", "end": "isrg-2026-10-20-outcome.svg", "note": "Volume expanded on the breakout session. Check whether the close was far enough above the pivot to hold.", "date": "2026-10-20", "source": "https://stockanalysis.com/stocks/isrg/history/", "resolution": "Oct 20: closed at $438.00, above the $434.89 pivot, on 1.8× its prior 20-session average volume. Oct 21: first close back below the pivot, at $428.12, 1 session later."}, {"ticker": "LLY", "year": "2026", "type": 5, "start": "lly-2026-10-30-setup.svg", "end": "lly-2026-10-30-outcome.svg", "note": "Even a high-volume push can fail. Compare the breakout close with the full width of the prior shelf.", "date": "2026-10-30", "source": "https://stockanalysis.com/stocks/lly/history/", "resolution": "Oct 30: closed at $1,417.54, above the $1,408.38 pivot, on 2.2× its prior 20-session average volume. Nov 5: first close back below the pivot, at $1,364.73, 4 sessions later."}, {"ticker": "APP", "year": "2026", "type": 5, "start": "app-2026-12-01-setup.svg", "end": "app-2026-12-01-outcome.svg", "note": "Price cleared the shelf on below-average volume. See whether buyers defended that level on the next sessions.", "date": "2026-12-01", "source": "https://stockanalysis.com/stocks/app/history/", "resolution": "Dec 1: closed at $427.82, above the $421.17 pivot, on 0.8× its prior 20-session average volume. Dec 3: first close back below the pivot, at $400.83, 2 sessions later."}, {"ticker": "IOVA", "year": "2024", "type": 6, "kind": "Breakout review", "start": "iova-1.png", "end": "iova-2.png", "credit": "El_Grappadura · TradingView via r/qullamaggie", "source": "https://www.reddit.com/r/qullamaggie/comments/1azxqfr/iova_exit_from_friday/", "assetSource": "https://www.tradingview.com/x/7aYqyR9A/", "extraSource": "https://www.tradingview.com/x/ansdzibL/", "note": "Compare two ways of drawing the pivot on the intraday chart. Where does each line put the first trigger?", "resolution": "The contributor identifies February 6 as the breakout on the first markup and February 7 on the alternate drawing. The second chart is another interpretation, not a later outcome or an independently verified trade."}, {"ticker": "CORT", "year": "2026", "date": "2026-08-17", "type": 6, "kind": "Breakout vs. earnings gap", "start": "cort-community-setup.svg", "end": "cort-community-outcome.svg", "credit": "sherynedian · r/qullamaggie · daily chart redrawn", "source": "https://www.reddit.com/r/qullamaggie/comments/1vr2os9/first_ever_trade_following_qullamaggie_breakout/", "assetSource": "https://stockanalysis.com/stocks/cort/history/", "note": "Separate the July 30 earnings gap from the later breakout attempt discussed in the post. Judge the base and volume without confusing the two events.", "resolution": "The reconstructed August 17 daily bar closed at $117.17. Its 541,103 shares traded were below each of the prior five sessions. CORT closed at $116.93 eight sessions later. The marked $116.57 level is the poster’s reported first-hour high; daily bars don’t verify their intraday entry or stop."}, {"ticker": "EVGO", "year": "2024", "type": 6, "kind": "Bullish episodic pivot", "start": "stockbee-31.png", "credit": "Pradeep Bonde / Stockbee · Traders4ACause", "source": "https://impact.traders4acause.org/wp-content/uploads/2024/11/02-Pradeep-Trade-Factory-2.pdf#page=31", "note": "Compare the quiet stretch before the gap with the first high-volume session afterward.", "resolution": "Bonde’s annotated slide marks the move out of a sideways stretch. The contrast between prior volume and the expansion is the useful comparison. The original slide already includes some subsequent price action."}, {"ticker": "ALAB", "year": "2024", "type": 6, "kind": "Bullish episodic pivot", "start": "stockbee-34.png", "credit": "Pradeep Bonde / Stockbee · Traders4ACause", "source": "https://impact.traders4acause.org/wp-content/uploads/2024/11/02-Pradeep-Trade-Factory-2.pdf#page=34", "note": "Look for signs that a stock coming off a longer decline is repricing, rather than simply continuing an established trend.", "resolution": "The marked event arrives after a recovery from a drawn-out decline. Compare it with EVGO’s more sideways run-up. The slide is Bonde’s own example, not a trade attributed to Qullamaggie."}, {"ticker": "EL", "year": "2024", "type": 6, "kind": "Bearish episodic pivot", "start": "stockbee-24.png", "credit": "Pradeep Bonde / Stockbee · Traders4ACause", "source": "https://impact.traders4acause.org/wp-content/uploads/2024/11/02-Pradeep-Trade-Factory-2.pdf#page=24", "note": "A bearish comparison. Identify the original gap and the separate entry area marked later on the chart.", "resolution": "Bonde distinguishes the initial selloff from a later entry. Study the reaction after the first decline instead of treating every large down day as the same setup. The original slide already includes subsequent price action."}]);
const $ = id => document.getElementById(id);
const library = $('cards'), query = $('query'), filters = $('filters'), detail = $('detail');
let group = 0, active = null, visible = [], opener = null;
const src = i => 'charts/' + (typeof i === 'number' ? String(i).padStart(2,'0') + '.png' : i);
const esc = str => String(str).replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const plural = (n, one, many) => n === 1 ? one : many;
groups.forEach((name,i)=>{
 const b = document.createElement('button');
 b.type='button'; b.textContent=name; b.setAttribute('aria-pressed',String(i===0));
 b.addEventListener('click',()=>{group=i;render();});
 filters.append(b);
});
function render(){
 const terms=query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
 visible=cases.filter(c=>(!group||c.type===group)&&terms.every(t=>[c.ticker,c.aka,c.year,c.date,c.kind,c.credit,groups[c.type]].join(' ').toLowerCase().includes(t)));
 [...filters.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)));
 $('count').textContent=visible.length+' '+plural(visible.length,'case','cases');
 const card=c=>`<button class="card" type="button" data-case="${c.start}" aria-label="Study ${esc(c.ticker)}, ${esc(c.date||c.year)}, ${esc(groups[c.type])}"><span class="card-top"><span class="symbol">${esc(c.ticker)}</span><span class="year">${esc(c.date||c.year)}</span></span><img class="thumb" src="${src(c.start)}" alt="" loading="lazy"><span class="card-bottom"><span>${esc(c.kind||groups[c.type])}</span><span class="action">Study setup</span></span></button>`;
 library.innerHTML=visible.filter(c=>c.type<5).map(card).join('');
 $('failed-cards').innerHTML=visible.filter(c=>c.type===5).map(card).join('');
 $('community-cards').innerHTML=visible.filter(c=>c.type===6).map(card).join('');
 $('community').hidden=!visible.some(c=>c.type===6);
 $('failed').hidden=!visible.some(c=>c.type===5);
 $('empty').hidden=!!visible.length;
}
function figure(c,i,label){
 const alt=esc(c.ticker+' '+c.year+': '+label);
 return `<figure><a href="${src(i)}" target="_blank" rel="noopener" aria-label="Open full-size ${alt} in a new tab"><img src="${src(i)}" alt="${alt}"></a><figcaption>${esc(label)} · Tap chart for full size</figcaption></figure>`;
}
function revealLabel(c){
 if(c.type===6) return c.ticker==='IOVA'?'Show alternate pivot':c.end?'Reveal later sessions':'Show study notes';
 if(c.type===5) return 'Reveal outcome';
 return c.paired?'Reveal after chart':'Reveal '+plural(c.end-c.start,'next chart','later charts');
}
function show(c){
 active=c;
 $('case-meta').textContent=(c.kind||groups[c.type])+' / '+(c.date||c.year);
 $('case-title').textContent=c.ticker;
 $('prompt').textContent=c.note;
 $('initial').innerHTML=figure(c,c.start,c.type===6?(c.ticker==='CORT'?'Daily reconstruction':'Contributor’s chart'):c.type===5?'Through the breakout session':c.paired?'Before the breakout':'First chart in the source sequence');
 if(c.type===6) $('initial').insertAdjacentHTML('beforeend',
  `<p class="credit">${esc(c.credit)} · <a href="${esc(c.source)}" target="_blank" rel="noopener noreferrer">Original source</a>${c.assetSource?` · <a href="${esc(c.assetSource)}" target="_blank" rel="noopener noreferrer">${c.ticker==='CORT'?'Daily price data':'Original chart'}</a>`:''}</p>`);
 $('follow').hidden=true; $('follow').replaceChildren();
 $('reveal').setAttribute('aria-expanded','false');
 $('reveal').textContent=revealLabel(c);
 const at=visible.indexOf(c);
 $('prev').disabled=at<=0; $('next').disabled=at>=visible.length-1;
 if (!detail.open) detail.showModal();
 detail.scrollTop=0;
 $('close').focus({preventScroll:true});
}
function openCard(e){
 const b=e.target.closest('button[data-case]');
 if(!b)return;
 opener=b;
 show(cases.find(c=>String(c.start)===b.dataset.case));
}
library.addEventListener('click',openCard);
$('failed-cards').addEventListener('click',openCard);
$('community-cards').addEventListener('click',openCard);
query.addEventListener('input',render);
$('close').addEventListener('click',()=>detail.close());
detail.addEventListener('close',()=>opener?.focus());
$('prev').addEventListener('click',()=>{const c=visible[visible.indexOf(active)-1];if(c)show(c);});
$('next').addEventListener('click',()=>{const c=visible[visible.indexOf(active)+1];if(c)show(c);});
$('reveal').addEventListener('click',()=>{
 const follow=$('follow'), button=$('reveal'), c=active;
 if(!follow.hidden){
  follow.hidden=true;follow.replaceChildren();button.setAttribute('aria-expanded','false');
  button.textContent=revealLabel(c);return;
 }
 follow.innerHTML=c.type===6?
  (c.end?figure(c,c.end,c.ticker==='IOVA'?'Alternate pivot markup':'Next eight sessions'):'')+
  `<p class="outcome">${esc(c.resolution)}${c.extraSource?` <a href="${esc(c.extraSource)}" target="_blank" rel="noopener noreferrer">Open alternate original chart</a>.`:''}</p>`:c.type===5?figure(c,c.end,'What happened next')+
  `<p class="outcome">${esc(c.resolution)} <a href="${esc(c.source)}" target="_blank" rel="noopener noreferrer">Historical data</a>.</p>`:Array.from({length:c.end-c.start},(_,j)=>figure(c,c.start+j+1,c.paired?'After the breakout':`Later chart ${j+1} of ${c.end-c.start}`)).join('');
 follow.hidden=false;button.setAttribute('aria-expanded','true');button.textContent=c.type===6?'Hide details':'Hide revealed charts';
});
render();
