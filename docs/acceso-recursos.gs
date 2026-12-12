/**
 * Acceso a los recursos del podcast (bernardovasquez.com.ar).
 * La web le pasa un mail y este script le da acceso de LECTURA a la carpeta Recursos, sin aviso de Drive
 * (el mail de bienvenida lo manda la web desde la casilla de Bernardo).
 *
 * Por qué existe: la web entra a Drive con el permiso drive.file, que solo deja compartir lo que creó ella.
 * Los PDF que Bernardo sube a mano no los creó la web, así que Drive le niega compartir la carpeta
 * (error appNotAuthorizedToChild). Este script corre con una cuenta que es editora de la carpeta.
 *
 * Instalación (una vez, con una cuenta que sea editora de Recursos):
 *   1. script.google.com › Proyecto nuevo. Pegar este archivo y cambiar CLAVE.
 *   2. Implementar › Nueva implementación › Aplicación web. Ejecutar como: Yo. Acceso: Cualquier usuario.
 *   3. Autorizar y pasar la URL (/exec) a Vercel como ACCESO_URL, y la clave como ACCESO_CLAVE.
 */
const CLAVE = 'CAMBIAR-ESTA-CLAVE';
const RECURSOS = '1Q4Wodutee4KyLRsbE92cSVX3k34RN0Z0'; // carpeta Recursos del Drive de consultas@

function doPost(e) {
  let d = {};
  try { d = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return salida({ ok: false, error: 'json' }); }
  if (d.clave !== CLAVE) return salida({ ok: false, error: 'clave' });
  const email = String(d.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return salida({ ok: false, error: 'email' });
  try {
    DriveApp.getFolderById(RECURSOS); // confirma que esta cuenta ve la carpeta (y pide el permiso de Drive)
    try {
      // sin aviso de Drive: la bienvenida la manda la web desde el Gmail de Bernardo
      compartir(email, false);
      return salida({ ok: true, aviso: false });
    } catch (err) {
      // a un mail que no es cuenta de Google, Drive solo le comparte con aviso
      compartir(email, true);
      return salida({ ok: true, aviso: true });
    }
  } catch (err2) {
    return salida({ ok: false, error: 'drive', detalle: String(err2 && err2.message).slice(0, 200) });
  }
}

function compartir(email, avisar) {
  const q = 'sendNotificationEmail=' + avisar + (avisar ? '&emailMessage=' + encodeURIComponent(MENSAJE) : '');
  const r = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + RECURSOS + '/permissions?' + q, {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    payload: JSON.stringify({ type: 'user', role: 'reader', emailAddress: email }),
    muteHttpExceptions: true,
  });
  if (r.getResponseCode() >= 300) throw new Error('Drive ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 150));
}

const MENSAJE = 'Acá tenés los recursos del podcast Antes que se lave. Cada episodio suma uno nuevo en esta carpeta.';

function salida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Para correr a mano desde el editor: pide los permisos y confirma que se ve la carpeta.
function probar() {
  Logger.log(DriveApp.getFolderById(RECURSOS).getName());
}

// Nunca se llama: está para que Apps Script pida el permiso completo de Drive (con solo getFolderById
// pide solo lectura y la API responde "insufficient authentication scopes" al compartir).
function permisoDeCompartir_() {
  DriveApp.getFolderById(RECURSOS).addViewer('nadie@example.com');
}
