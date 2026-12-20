<?php
// Recebe o formulário de contato do site e envia por e-mail para o comercial.
header('Content-Type: application/json; charset=utf-8');

const DESTINO = 'comercial@actionboxsistemas.com.br';
const REMETENTE = 'site@actionboxsistemas.com.br'; // precisa ser um endereço do próprio domínio

function resp($ok, $erro = '') {
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'erro' => $erro]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); resp(false, 'Método inválido.'); }

// Anti-spam: campo oculto que humanos não preenchem
if (!empty($_POST['site'])) { resp(true); }

// Limite simples: 1 envio a cada 30s por sessão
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
$mensagem = trim(strip_tags((string)($_POST['mensagem'] ?? '')));
$mensagem = mb_substr($mensagem, 0, 3000);

if ($nome === '' || $telefone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    resp(false, 'Preencha nome, e-mail válido e telefone.');
}
if (stripos($interesse, 'Tenho interesse') === 0) { $interesse = 'Não informado'; }

$pagina = limpa($_SERVER['HTTP_REFERER'] ?? '', 200);
$corpo = "Novo contato pelo site Actionbox Sistemas\n\n"
       . "Nome: $nome\nE-mail: $email\nTelefone/WhatsApp: $telefone\nInteresse: $interesse\n\n"
       . "Mensagem:\n" . ($mensagem !== '' ? $mensagem : '(sem mensagem)') . "\n\n"
       . "Página: $pagina\nData: " . date('d/m/Y H:i') . "\n";

$assunto = '=?UTF-8?B?' . base64_encode("Contato do site: $nome") . '?=';
$headers = "From: Site Actionbox <" . REMETENTE . ">\r\n"
         . "Reply-To: $nome <$email>\r\n"
         . "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n";

if (mail(DESTINO, $assunto, $corpo, $headers, '-f' . REMETENTE)) {
    $_SESSION['ultimo'] = time();
    resp(true);
}
http_response_code(500);
resp(false, 'Não foi possível enviar agora. Fale conosco pelo WhatsApp (38) 99142-0242.');
