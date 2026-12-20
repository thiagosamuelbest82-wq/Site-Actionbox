<?php
// Recebe o formulário de contato do site e envia por e-mail para o comercial.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

const DESTINO = 'comercial@actionboxsistemas.com.br';
const REMETENTE = 'site@actionboxsistemas.com.br'; // precisa ser um endereço do próprio domínio

function resp($ok, $erro = '') {
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'erro' => $erro]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); resp(false, 'Método inválido.'); }

// Só aceita envios vindos do próprio site (bloqueia formulários colocados em outros sites)
$origem = $_SERVER["HTTP_ORIGIN"] ?? ($_SERVER["HTTP_REFERER"] ?? "");
$hostOrigem = $origem !== "" ? parse_url($origem, PHP_URL_HOST) : "";
if (!is_string($hostOrigem) || !preg_match("/^([a-z0-9-]+\.)?actionboxsistemas\.com\.br$/i", $hostOrigem)) {
    http_response_code(403); resp(false, "Origem não permitida.");
}

// Limite por IP: no máximo 5 envios por hora (vale mesmo sem cookies)
$ip = $_SERVER["REMOTE_ADDR"] ?? "0";
$arq = sys_get_temp_dir() . "/ab_form_" . md5($ip);
$marcas = is_file($arq) ? array_filter(array_map("intval", explode(",", (string)@file_get_contents($arq))), fn($t) => $t > time() - 3600) : [];
if (count($marcas) >= 5) { http_response_code(429); resp(false, "Muitos envios seguidos. Tente novamente mais tarde ou fale pelo WhatsApp (38) 99142-0242."); }

// Anti-spam: campo oculto que humanos não preenchem
if (!empty($_POST['site'])) { resp(true); }

// Limite simples: 1 envio a cada 30s por sessão
session_set_cookie_params(["httponly" => true, "secure" => true, "samesite" => "Lax"]);
session_start();
if (isset($_SESSION['ultimo']) && time() - $_SESSION['ultimo'] < 30) {
    resp(false, 'Aguarde alguns segundos para enviar novamente.');
}

function limpa($v, $max = 2000) {
    $v = trim(strip_tags((string)$v));
    $v = str_replace(["\r", "\n"], ' ', $v); // evita injeção de cabeçalho
    return mb_substr($v, 0, $max);
}

$nome     = limpa($_POST['nome'] ?? '', 120);
$email    = limpa($_POST['email'] ?? '', 160);
$telefone = limpa($_POST['telefone'] ?? '', 40);
$interesse = limpa($_POST['interesse'] ?? '', 80);
$lp = limpa($_POST['lp'] ?? '', 60);
$porte = limpa($_POST['porte'] ?? '', 60);
$utm = limpa($_POST['utm'] ?? '', 300);
$mensagem = trim(strip_tags((string)($_POST['mensagem'] ?? '')));
$mensagem = mb_substr($mensagem, 0, 3000);

if ($nome === '' || $telefone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    resp(false, 'Preencha nome, e-mail válido e telefone.');
}
if (stripos($interesse, 'Tenho interesse') === 0) { $interesse = 'Não informado'; }

$pagina = limpa($_SERVER['HTTP_REFERER'] ?? '', 200);
$corpo = "Novo contato pelo site Actionbox Sistemas" . ($lp !== "" ? " (landing page: $lp)" : "") . "\n\n"
       . "Nome: $nome\nE-mail: $email\nTelefone/WhatsApp: $telefone\nInteresse: $interesse\n\n"
       . "Mensagem:\n" . ($mensagem !== '' ? $mensagem : '(sem mensagem)') . "\n\n"
       . "Página: $pagina\n" . ($porte !== "" ? "Porte: $porte\n" : "") . ($utm !== "" ? "Campanha: $utm\n" : "") . "Data: " . date('d/m/Y H:i') . "\n";

$assunto = '=?UTF-8?B?' . base64_encode(($lp !== '' ? "[LP $lp] " : '') . "Contato do site: $nome") . '?=';
$headers = "From: Site Actionbox <" . REMETENTE . ">\r\n"
         . "Reply-To: $nome <$email>\r\n"
         . "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n";

if (mail(DESTINO, $assunto, $corpo, $headers, '-f' . REMETENTE)) {
    $_SESSION['ultimo'] = time();
    $marcas[] = time(); @file_put_contents($arq, implode(",", $marcas), LOCK_EX);
    resp(true);
}
http_response_code(500);
resp(false, 'Não foi possível enviar agora. Fale conosco pelo WhatsApp (38) 99142-0242.');
