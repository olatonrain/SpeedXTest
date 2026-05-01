<?php
header('Content-Type: application/octet-stream');
header('Content-Description: File Transfer');
header('Content-Disposition: attachment; filename="random.dat"');
header('Expires: 0');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

// Set the amount of data to send (default 100MB if not specified)
$chunks = isset($_GET['ckSize']) ? intval($_GET['ckSize']) : 4;
if ($chunks < 1) $chunks = 1;
if ($chunks > 100) $chunks = 100;

$data = str_repeat('0', 1048576); // 1MB of zeros

for ($i = 0; $i < $chunks; $i++) {
    echo $data;
    flush();
}
