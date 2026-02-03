<?php
require_once __DIR__ . "/conn.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $supplier_name = $_POST['supplier_name'];
    $contact_info  = $_POST['contact_info'];

    $sql = "INSERT INTO suppliers (supplier_name, contact_info)
            VALUES (?, ?)";

    $stmt = mysqli_prepare($conn, $sql);
    mysqli_stmt_bind_param($stmt, "ss",
        $supplier_name,
        $contact_info
    );

    if (mysqli_stmt_execute($stmt)) {
        echo "Supplier added successfully ✅";
    } else {
        echo "Error: " . mysqli_error($conn);
    }
}
?>
