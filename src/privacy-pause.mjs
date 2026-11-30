// The BrightPause privacy text in the BrightPause section of the home page.
// /pause/privacy/ (the Microsoft Store "Privacy policy" link) redirects to it.
const block = (h, parts) => `<div class="policy" id="bp-privacy">
    <h3>${h}</h3>
    ${parts.map((p) => `<p>${p}</p>`).join("\n    ")}
  </div>`;

export const pausePrivacy = {
  en: block("Privacy", [
    "BrightPause collects nothing about you and shares nothing with anyone. No account, no ads, no analytics.",
    "Your settings, break history, the time of the last update check, and your background picture, if you pick one, stay on your PC. So does a small log of why breaks started or waited, which can name the full-screen app. Uninstalling the Store version deletes all of it.",
    "To avoid interrupting calls, it asks Windows whether another app is using the microphone or camera. It never listens, watches or records itself, and you can turn this off.",
    "The Store version makes no network connections. A build from the source code contacts GitHub only to check for updates, when you ask or turn on automatic updates.",
  ]),
  fr: block("Confidentialité", [
    "BrightPause ne collecte rien sur vous et ne partage rien avec personne. Ni compte, ni pub, ni statistiques d'usage.",
    "Vos réglages, l'historique de vos pauses, l'heure de la dernière vérification des mises à jour et votre image de fond, si vous en choisissez une, restent sur votre PC. Un petit journal y reste aussi : il note pourquoi une pause a commencé ou attendu, et peut nommer l'app en plein écran. La désinstallation de la version du Store supprime le tout.",
    "Pour ne pas interrompre les appels, il demande à Windows si une autre app utilise le microphone ou la caméra. Lui-même n'écoute, ne regarde et n'enregistre jamais rien, et vous pouvez désactiver cette vérification.",
    "La version du Store ne se connecte à aucun réseau. Une version compilée à partir du code source se connecte à GitHub uniquement pour vérifier les mises à jour, quand vous le demandez ou activez les mises à jour automatiques.",
  ]),
};
