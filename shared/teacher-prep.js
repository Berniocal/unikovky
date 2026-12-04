(function(root){
 'use strict';
 root.BernioTeacherPrep=function({length,stationCount,set,word,esc}){
  return `<ol class="prep-flow" role="list">
<li class="prep-step" aria-labelledby="prep-mode">
 <h2 id="prep-mode">1. Vyberte verzi hry</h2>
 <div class="game-mode" role="group" aria-labelledby="prep-mode"><button id="mode-mobile" type="button" aria-pressed="true">Mobil + papír</button><button id="mode-paper" type="button" aria-pressed="false">Pouze papír</button></div>
</li>
<li class="prep-step" aria-labelledby="prep-length">
 <h2 id="prep-length">2. Vyberte počet úloh</h2>
 <div class="length-choice"><select id="game-length" aria-labelledby="prep-length">${[6,8,12].map(n=>`<option value="${n}" ${n===length?'selected':''}>${n} úloh</option>`).join('')}</select><p class="small muted">${stationCount} stanovišť<span class="mobile-only"> · až ${stationCount} týmů</span></p><p id="length-msg" class="small bad" role="status"></p></div>
</li>
<li class="prep-step" aria-labelledby="prep-set">
 <h2 id="prep-set">3. Zvolte sadu příkladů</h2>
 <div class="variant-row"><div><span class="prep-field-label">Aktuální číslo sady</span><strong id="active-variant" class="variant-number">${esc(set)}</strong></div><div><label for="variant-input">Číslo sady příkladů</label><input id="variant-input" type="number" inputmode="numeric" min="0" max="999999999" step="1" value="${esc(set)}"></div></div>
 <button id="new-set" type="button" class="primary">Vygenerovat náhodnou sadu</button><span id="set-status" role="status" class="small muted"></span>
</li>
<li class="prep-step" aria-labelledby="prep-word">
 <h2 id="prep-word">4. Zadejte tajenku</h2>
 <input id="mission-word" type="text" autocomplete="off" spellcheck="false" value="${esc(word)}" aria-labelledby="prep-word" aria-describedby="word-status"><div id="word-status" class="small muted" role="status">${length}/${length} znaků · mezery se nepočítají</div>
</li>
<li class="prep-step" id="school-env" aria-labelledby="prep-school">
 <h2 id="prep-school">5. Přidejte úlohy ze školy</h2>
 <p class="small muted">Volitelné. Zadejte otázku a správný počet. Žáci zjištěný počet dosadí na papíře.</p>
 <div id="school-rows"></div><button id="school-add" type="button">+ Přidat otázku</button><p class="small muted">Až ${length} otázek, počty 1–999.</p><p id="school-status" class="small muted" role="status"></p>
</li>
<li class="prep-step" aria-labelledby="prep-stations">
 <h2 id="prep-stations">6. Připravte stanoviště</h2>
 <div class="mobile-only"><p>Rozmístěte ${stationCount} očíslovaných QR kartiček. Pokud už máte společnou sadu, použijte ji znovu.</p><button id="dl-stations" class="primary" type="button">Stáhnout QR kartičky (PDF)</button></div>
 <div class="paper-only"><p>Vytiskněte a rozmístěte ${stationCount} kartiček s úlohami a opravami (${length} stran A4).</p><p id="prep-stations-status" class="small bad prep-warning"></p><button id="dl-paper" class="primary" type="button">Stáhnout papírová stanoviště (PDF)</button></div><p class="small muted prep-warning" role="status" data-pdf-status></p>
</li>
<li class="prep-step" aria-labelledby="prep-team">
 <h2 id="prep-team">7. Rozdejte týmové listy</h2>
 <p>Každému týmu dejte jeden list a papír na výpočty. Na jednu A4 se tisknou dva týmové listy.</p><button id="dl-team" class="primary" type="button">Stáhnout týmový list (PDF)</button><p class="small muted prep-warning" role="status" data-pdf-status></p>
</li>
<li class="prep-step" aria-labelledby="prep-start">
 <h2 id="prep-start">8. Odstartujte hru</h2>
 <div class="mobile-only"><p>Každému týmu přidělte jiné číslo od 1 do ${stationCount}. Tým jedním telefonem naskenuje vstupní QR, zadá název a číslo, povolí kameru a vyrazí na první stanoviště.</p>
 <p class="small bad prep-warning" id="prep-output-status" role="status"></p>
 <button id="entry-qr" class="entry-qr qr-project" type="button" aria-label="Zvětšit vstupní QR kód"></button><p class="small qr-hint" id="qr-msg">Kliknutím zvětšíte QR kód na celou obrazovku.</p><a id="entry-url" hidden class="entry-link" target="_blank" rel="noopener">Otevřít hru pro žáky</a></div>
 <div class="paper-only"><p>Každému týmu přidělte jiné startovní stanoviště: <strong id="paper-starts"></strong>. Číslo startu zapište na týmový list.</p></div>
</li>
<li class="prep-step" aria-labelledby="prep-play">
 <h2 id="prep-play">9. Odehrajte hru</h2>
 <div class="mobile-only"><p>Tým na stanovišti naskenuje QR, vypočítá úlohu a zvolí A, B nebo C. Po správné odpovědi a skenu dalšího stanoviště zapíše znak do tajenky. Chybná odpověď vede na opravné stanoviště a zpět k úloze.</p><p>Po poslední správné odpovědi už tým nic neskenuje. Zapíše si poslední znak a zadá celou tajenku do telefonu. Po ověření učiteli ukáže herní deník.</p></div>
 <div class="paper-only"><p>Tým vypočítá úlohu, zvolí A, B nebo C, zapíše znak do uvedeného políčka tajenky a přejde na stanoviště uvedené u odpovědi. Opravná kartička vysvětlí chybu: škrtněte chybný znak a vraťte se k úloze.</p><p>Po vyřešení všech ${length} úloh a návratu na start tým odevzdá tajenku. Na list zapisuje stanoviště a čas začátku i konce.</p></div>
</li>
<li class="prep-step" aria-labelledby="prep-files">
 <h2 id="prep-files">10. Stáhněte zadání a řešení</h2>
 <p id="prep-files-status" class="small bad prep-warning"></p><p id="pdf-status" class="small muted" role="status"></p>
 <div class="export-row"><button id="pdf-tasks" type="button">Zadání všech příkladů (PDF)</button><button id="pdf-solutions" type="button">Řešení všech příkladů (PDF)</button></div>
</li>
</ol>`;
 };
})(window);
