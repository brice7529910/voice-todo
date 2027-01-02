<?php
// Reçoit le formulaire de contact et l'envoie à l'adresse du studio. Rien n'est enregistré sur le serveur.
// Hébergement gratuit OVH : 10 e-mails par heure au maximum. On s'arrête à 8, le site propose alors la messagerie du visiteur.
const A = 'contact@studio-kertizi.fr';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function fin($code, $ok) { http_response_code($code); echo json_encode(['ok' => $ok]); exit; }
function champ($n, $max) {
  $v = isset($_POST[$n]) && is_string($_POST[$n]) ? trim($_POST[$n]) : '';
  if (strlen($v) > $max || !preg_match('//u', $v)) fin(400, false);
  return $v;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') fin(405, false);
$o = $_SERVER['HTTP_ORIGIN'] ?? '';
if (preg_replace('#^https?://#', '', $o) !== ($_SERVER['HTTP_HOST'] ?? '')) fin(403, false);
// Champ invisible : seul un robot le remplit. On lui répond oui, sans rien envoyer.
if (champ('site', 500) !== '') fin(200, true);
$nom = preg_replace('/[\x00-\x1F\x7F]+/', ' ', champ('nom', 200));
$act = preg_replace('/[\x00-\x1F\x7F]+/', ' ', champ('act', 200));
$mel = champ('mel', 200);
$msg = champ('msg', 8000);
$pris = champ('pris', 2000);
if ($nom === '' || $msg === '' || !filter_var($mel, FILTER_VALIDATE_EMAIL)) fin(400, false);
// Compteur commun à tout le site : seulement des heures d'envoi, aucune donnée sur les visiteurs.
$f = @fopen(sys_get_temp_dir() . '/kertizi-envois-' . md5(__DIR__), 'c+');
if ($f && flock($f, LOCK_EX)) {
  $t = array_filter(explode(',', stream_get_contents($f)), function ($x) { return (int)$x > time() - 3600; });
  if (count($t) >= 8) fin(429, false);
  $t[] = time();
  ftruncate($f, 0); rewind($f); fwrite($f, implode(',', $t)); fclose($f);
}
$corps = "Nom : $nom\nActivité : " . ($act ?: 'non précisée') . "\nE-mail : $mel\n" . ($pris !== '' ? "\nServices choisis :\n$pris\n" : '') . "\nMessage :\n$msg\n\n--\nEnvoyé depuis le formulaire du site. Répondez à cet e-mail pour écrire au visiteur.\n";
// Nom et heure dans le titre : sinon la messagerie range tous les clients dans la même conversation.
date_default_timezone_set('Europe/Paris');
$titre = 'Demande de ' . (preg_match('/^.{1,40}/u', $nom, $n) ? $n[0] : 'visiteur') . ', le ' . date('d/m à H:i');
$sujet = implode(' ', array_map(function ($x) { return '=?UTF-8?B?' . base64_encode($x) . '?='; }, preg_split('/(?<=\G.{10})/us', $titre, -1, PREG_SPLIT_NO_EMPTY)));
$ok = mail(A, $sujet, chunk_split(base64_encode($corps)), implode("\r\n", ['From: Studio Kertizi <' . A . '>', 'Reply-To: ' . $mel, 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: base64']));
fin($ok ? 200 : 500, $ok);
