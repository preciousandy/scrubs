<?php
// backend/controllers/send_wire_proof_email.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../vendor/autoload.php';  // Path to PHPMailer

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  echo json_encode(["success" => false, "message" => "Invalid request"]);
  exit();
}

// Read from $_POST (FormData sends as form fields)
$total = $_POST['total'] ?? '0.00';
$items_json = $_POST['items'] ?? '[]';
$cart = json_decode($items_json, true) ?? [];

if (empty($_FILES['proof'])) {
  echo json_encode(["success" => false, "message" => "No file uploaded"]);
  exit();
}

$file = $_FILES['proof'];
$temp_path = $file['tmp_name'];
$file_name = $file['name'];

// Save file locally (optional backup)
$uploadDir = "../wire_proofs/";
if (!is_dir($uploadDir)) mkdir($uploadDir, 0777, true);
move_uploaded_file($temp_path, $uploadDir . $file_name);

// Email settings
$to_email = "hisandherssrubs@gmail.com";
$from_email = "orders@hisandherscrubs.com";
$from_name = "His&Her Scrubs";

$mail = new PHPMailer(true);

try {
  $mail->isSMTP();
  $mail->Host       = 'smtp.gmail.com';
  $mail->SMTPAuth   = true;
  $mail->Username   = 'hisandherssrubs@gmail.com';
  $mail->Password   = '';
  $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
  $mail->Port       = 587;

  $mail->setFrom($from_email, $from_name);
  $mail->addAddress($to_email);
  $mail->addAttachment($temp_path, $file_name);  // Attach original temp file

  $mail->isHTML(false);
  $mail->Subject = "New Wire Transfer Order - Total: $" . $total;

  $body = "New Wire Transfer Order!\n\n";
  $body .= "Total Amount: $" . $total . "\n\n";
  $body .= "Order Items:\n";
  foreach ($cart as $item) {
    $body .= "- " . ($item['title'] ?? 'Product') . " - $" . ($item['price'] ?? '0.00') . "\n";
  }
  $body .= "\nProof of payment attached: " . $file_name . "\n\n";
  $body .= "Date: " . date("Y-m-d H:i:s");

  $mail->Body = $body;
  $mail->send();

  echo json_encode(["success" => true, "message" => "Proof and order sent to email!"]);
} catch (Exception $e) {
  echo json_encode(["success" => false, "message" => "Failed: " . $mail->ErrorInfo]);
}
?>