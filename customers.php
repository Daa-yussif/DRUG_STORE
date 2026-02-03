<?php
require_once __DIR__ . "/conn.php";

// Check if form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST['customer_name'];
    $phone = $_POST['phone_number'];

    // Prepare and bind to prevent SQL injection
    $stmt = $conn->prepare("INSERT INTO customers (customer_name, phone_number) VALUES (?, ?)");
    $stmt->bind_param("ss", $name, $phone);

    if ($stmt->execute()) {
        echo "<p style='color: green;'>Customer added successfully!</p>";
    } else {
        echo "Error: " . $stmt->error;
    }

    $stmt->close();
}
?>