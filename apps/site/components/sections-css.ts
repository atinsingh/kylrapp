/** Styles for the marketing sections shared by the home, sell and rent pages: hero, cheque card, calculators, form, FAQ. */
export const sectionsCss = `
.hero{position:relative;padding:56px 0 96px;overflow:hidden}
.hero .grid2{grid-template-columns:1.1fr .9fr;gap:48px;align-items:center}
.hero-copy{display:flex;flex-direction:column;gap:26px}
.pill{align-self:flex-start;background:#fff;border:1px solid var(--line);border-radius:999px;padding:7px 14px 7px 10px;font-size:14px;font-weight:600;display:inline-flex;gap:8px;align-items:center}
.pill i{width:8px;height:8px;border-radius:50%;background:var(--money);display:block}
.scribble{position:relative;white-space:nowrap;color:var(--money)}
.scribble svg{position:absolute;left:-2%;right:-2%;bottom:-.16em;width:104%;height:.3em;overflow:visible}
.hero-ctas{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
.hero-ctas .quiet{font-weight:600;color:var(--ink);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px;text-decoration-color:var(--hl)}
.cheque-wrap{position:relative;padding:18px 0 0 18px}
.cheque-wrap::before{content:"";position:absolute;inset:36px -14px -16px 34px;background:var(--hl);border-radius:26px;transform:rotate(3deg)}
.cheque{position:relative;background:#fff;border:1.5px solid var(--ink);border-radius:22px;padding:28px 28px 22px;display:flex;flex-direction:column;gap:16px;transform:rotate(-1.2deg);box-shadow:6px 8px 0 var(--ink)}
.cheque-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;color:var(--muted);font-size:16px}
.cheque-top strong{font:800 30px/1 var(--f-display),var(--f-body),sans-serif;letter-spacing:-.02em;color:var(--ink)}
.cheque input{width:100%;accent-color:var(--brand);height:30px;margin:0}
.cheque-line{border-top:2px dashed var(--sep)}
.cheque-out{display:flex;flex-direction:column;gap:2px;color:var(--muted)}
.cheque-amt{white-space:nowrap;font:800 clamp(28px,3.3vw,42px)/1.05 var(--f-display),var(--f-body),sans-serif;letter-spacing:-.035em;color:var(--money);font-variant-numeric:tabular-nums}
.cheque-amt small{font-size:.45em;font-weight:600;color:var(--muted);letter-spacing:0}
.cheque-sub{font-size:15px}
.cheque-uses{margin:0;font-size:15px;color:var(--ink);background:var(--paper);border-radius:12px;padding:12px 14px}
.note-arrow{position:absolute;right:8px;top:-34px;display:flex;align-items:flex-end;gap:6px;transform:rotate(4deg)}
.note-arrow svg{width:44px;height:40px;margin-bottom:-22px}
.split{background:#fff;border:1.5px solid var(--ink);border-radius:22px;padding:28px;box-shadow:6px 8px 0 var(--ink)}
.split-bar{display:flex;height:76px;border-radius:14px;overflow:hidden;margin:14px 0 10px;font-weight:700}
.split-you{flex:7;background:var(--money);color:#fff;display:flex;flex-direction:column;justify-content:center;padding:0 18px}
.split-us{flex:3;background:var(--well);color:var(--ink);display:flex;flex-direction:column;justify-content:center;padding:0 14px}
.split-bar small{font-weight:500;font-size:13px;opacity:.85}
.steps3{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;counter-reset:n}
.steps3 li{list-style:none;counter-increment:n;display:flex;flex-direction:column;gap:8px}
.steps3 li::before{content:counter(n);font:800 54px/1 var(--f-display),var(--f-body),sans-serif;color:var(--hl);-webkit-text-stroke:1.5px var(--ink)}
.steps3 p{margin:0;color:var(--muted)}
.calc{position:relative;background:#fff;border:1.5px solid var(--ink);border-radius:24px;padding:10px;box-shadow:6px 8px 0 var(--ink)}
.calc-in{padding:18px 18px 14px;display:flex;flex-direction:column;gap:16px}
.calc-price{display:flex;flex-direction:column;gap:2px;font-size:14px;color:var(--muted)}
.calc-price strong{font:800 32px/1.1 var(--f-display),var(--f-body),sans-serif;letter-spacing:-.02em;color:var(--ink)}
.calc-price input{width:100%;accent-color:var(--brand);margin-top:8px;height:28px}
.calc-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px}
.seg-row{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:var(--muted)}
.seg{display:flex;background:var(--well);border-radius:10px;padding:3px;gap:2px}
.seg button{flex:1;border:0;background:none;border-radius:8px;min-height:34px;font-size:13px;font-weight:600;color:var(--muted);cursor:pointer;white-space:nowrap;padding:0 6px}
.seg button[aria-checked=true]{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(11,18,32,.14)}
.calc-out{background:var(--ink);color:#fff;border-radius:16px;padding:22px 22px 18px}
.calc-k{font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:rgba(255,255,255,.66)}
.calc-big{font:800 52px/1.05 var(--f-display),var(--f-body),sans-serif;letter-spacing:-.035em;margin:2px 0 12px}
.calc-rows{list-style:none;margin:0;padding:0;font-size:14px}
.calc-rows li{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-top:1px dashed rgba(255,255,255,.22);color:rgba(255,255,255,.8)}
.calc-rows li span:last-child{font-variant-numeric:tabular-nums;color:#fff;font-weight:600;white-space:nowrap}
.calc-rows .calc-back span{color:#6EE7B7!important;font-weight:600}
.calc-vs{margin-top:12px;font-size:13px;color:rgba(255,255,255,.6)}
.still{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:6px 40px}
.still li{display:flex;gap:14px;padding:18px 0;border-top:1px solid var(--line)}
.still svg{flex:none;margin-top:4px;color:var(--money)}
.still strong{display:block;font-size:18px}
.still span{color:var(--muted);font-size:16px}
.catch{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.catch>div{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:26px;display:flex;flex-direction:column;gap:10px}
.catch p{margin:0;color:rgba(255,255,255,.74);font-size:16px}
.also{display:grid;grid-template-columns:1.25fr 1fr;gap:20px;align-items:stretch}
.also-col{display:flex;flex-direction:column;gap:20px}
.price-tag{font:800 44px/1 var(--f-display),var(--f-body),sans-serif;letter-spacing:-.03em}
.faq details{border-top:1px solid var(--line);padding:22px 0}
.faq details:last-child{border-bottom:1px solid var(--line)}
.faq summary{font-size:19px;font-weight:600;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-size:24px;font-weight:400;color:var(--brand);line-height:1}
.faq details[open] summary::after{content:"−"}
.faq p{color:var(--muted);margin:12px 0 0;max-width:70ch}
.lf{background:#fff;border:1.5px solid var(--ink);border-radius:24px;padding:28px;box-shadow:6px 8px 0 var(--ink);display:flex;flex-direction:column;gap:16px;position:relative}
.lf-done{gap:10px;padding:40px 28px}
.lf-row{display:flex;flex-direction:column;gap:8px}
.lf-label,.lf-field{font-size:14px;font-weight:600;color:var(--ink)}
.lf .seg{flex-wrap:wrap}
.lf .seg button{min-height:40px;font-size:14px;flex:1 0 auto;padding:0 12px}
.lf .seg button[aria-checked=true]{background:var(--brand);color:#fff;box-shadow:none}
.lf-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.lf-field{display:flex;flex-direction:column;gap:6px}
.lf-field>span{display:flex;gap:6px;align-items:baseline}
.lf-field small{font-weight:400;color:var(--faint)}
.lf-field input,.lf-field select,.lf-field textarea{font:inherit;font-weight:400;font-size:16px;min-height:48px;border-radius:12px;border:1px solid var(--sep);background:#fff;padding:0 14px;color:var(--ink);width:100%}
.lf-field textarea{padding:12px 14px;resize:vertical}
.lf-field input:focus,.lf-field select:focus,.lf-field textarea:focus{outline:none;border-color:var(--brand);box-shadow:0 0 0 3px rgba(35,80,240,.22)}
.lf-check{display:flex;gap:10px;align-items:flex-start;font-size:15px;color:var(--muted)}
.lf-check input{width:18px;height:18px;margin-top:3px;accent-color:var(--brand);flex:none}
.lf-error{background:#FDECEA;color:#C8281E;border-radius:12px;padding:12px 14px;font-size:15px;font-weight:500}
.lf .btn[disabled]{opacity:.6;cursor:default}
@media (max-width:960px){.hero .grid2{grid-template-columns:1fr}.steps3,.catch,.also,.still{grid-template-columns:1fr}.note-arrow{display:none}}
@media (max-width:560px){.hero{padding:32px 0 64px}.calc-opts{grid-template-columns:1fr}.calc-big{font-size:42px}.lf{padding:22px 18px}.lf-grid{grid-template-columns:1fr}.cheque{padding:22px 20px 18px}.cheque-wrap{padding:8px 0 0}.cheque-wrap::before{inset:24px -6px -12px 14px}}
`;
