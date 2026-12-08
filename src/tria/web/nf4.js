'use strict';
async function refreshMonitoring() {
  const target = el('monitor-data');
  try {
    const m = await api('/api/v1/monitoring');
    const ms = x => x === null ? 'Sin ejecuciones' : x.toLocaleString('es-ES') + ' ms';
    const rows = [['Servicio', 'Operativo'], ['Base de datos', m.database],
      ['Motor', m.mode === 'xrv' ? (m.model_loaded ? 'IA cargada' : 'IA pendiente de carga') : 'Prueba sin IA'],
      ['Estudios guardados', m.persisted.studies], ['Análisis guardados', m.persisted.analyses],
      ['Inferencias IA (sesión)', m.session.completed], ['Errores de modelo (sesión)', m.session.errors],
      ['Pruebas sin IA (sesión)', m.session.demo], ['Último procesamiento', ms(m.session.last_ms)],
      ['Media de procesamiento', ms(m.session.mean_ms)]];
    target.replaceChildren();
    for (const [label, value] of rows) {
      const cell = document.createElement('div'); appendRow(cell, label, value); target.append(cell);
    }
  } catch (e) { target.textContent = 'Monitorización no disponible: ' + e.message; }
}
el('monitor-refresh').addEventListener('click', refreshMonitoring);
refreshMonitoring();
setInterval(refreshMonitoring, 5000);
api('/api/v1/examples').then(names => {
  for (const name of names) { const opt = document.createElement('option'); opt.value = name; opt.textContent = name; el('example-select').append(opt); }
}).catch(e => { el('example-load').disabled = true; setStatus('Muestras no disponibles: ' + e.message, 'error'); });
el('example-load').addEventListener('click', async () => {
  const name = el('example-select').value;
  if (!name || busy) return;
  setBusy(true, 'Recuperando muestra académica…');
  try {
    const response = await fetch('/api/v1/examples/' + encodeURIComponent(name));
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const dt = new DataTransfer(); dt.items.add(new File([await response.blob()], name, {type:'image/png'}));
    el('image-file').files = dt.files;
    el('image-file').dispatchEvent(new Event('change', {bubbles:true}));
    setStatus('Muestra seleccionada. Pulsa Cargar imagen.');
  } catch(e) { setStatus('No se pudo recuperar la muestra: ' + e.message, 'error'); }
  finally { setBusy(false); }
});
