<?php
header('Content-Type: application/json');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

$ip = $_SERVER['REMOTE_ADDR'];
if ($ip == "::1") $ip = "127.0.0.1";

$isp = "Local Network / Test Server";

echo json_encode([
    "processedString" => $ip . " - " . $isp,
    "rawIspInfo" => ["name" => $isp]
]);
