<?php
require_once __DIR__ . "/conn.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect data from the form
    $drug_name    = $_POST['drug_name'];
    $category     = $_POST['category'];
    $price        = $_POST['price'];
    $quantity     = $_POST['stock_quantity'];
    $mfg_date     = $_POST['mfg_date'];
    $expiry_date  = $_POST['expiry_date'];
    $supplier     = $_POST['supplier_name'];

    // SQL query using placeholders
    $sql = "INSERT INTO drug (drug_name, category, price, stock_quantity, mfg_date, expiry_date, supplier_name) 
            VALUES (?, ?, ?, ?, ?, ?, ?)";

    $stmt = mysqli_prepare($conn, $sql);

    // Bind parameters: s = string, d = double/decimal, i = integer
    mysqli_stmt_bind_param($stmt, "ssdisss", 
        $drug_name, 
        $category, 
        $price, 
        $quantity, 
        $mfg_date, 
        $expiry_date, 
        $supplier
    );

    if (mysqli_stmt_execute($stmt)) {
        echo "<p style='color: green;'>Drug added to drug successfully!</p>";
    } else {
        echo "Error: " . mysqli_error($conn);
    }
    
    mysqli_stmt_close($stmt);
}
?>