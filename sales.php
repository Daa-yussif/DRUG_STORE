<?php
require_once __DIR__ . "/conn.php";


/* DELETE SALE */
if (isset($_GET['delete'])) {
  $id = (int)$_GET['delete'];
  $conn->query("DELETE FROM sales WHERE id = $id");
  header("Location: sales.php");
  exit;
}

/* ADD SALE */
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $customer = $_POST['customer_name'];
  $drug = $_POST['drug_name'];
  $quantity = $_POST['quantity'];
  $amount = $_POST['total_amount'];

  $stmt = $conn->prepare(
    "INSERT INTO sales (customer_name, drug_name, quantity, total_amount) VALUES (?, ?, ?, ?)"
  );
  $stmt->bind_param("ssid", $customer, $drug, $quantity, $amount);
  $stmt->execute();
}

/* FETCH SALES */
$result = $conn->query("SELECT * FROM sales ORDER BY id DESC");





?>
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Dashboard | Menzbek Pharmacy</title>
    <link rel="stylesheet" href="style.css" />
     <link rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  </head>
  <body>
    <!-- Sidebar -->
    <div class="overlay"></div>

    <aside class="sidebar">
      <div class="logo">
        <h2>Menzbek</h2>
        <span>Pharmacy Admin</span>
      </div>

      <nav>
        <a class="active" href="dashboard.html">Dashboard</a>
        <a href="drugs.html">Drugs</a>
        <a href="customers.html">Customers</a>
        <a href="suppliers.html">Suppliers</a>
        <a href="sales.html">Sales</a>
      </nav>
    </aside>

    <main class="content">
      <header class="topbar">
        <button class="menu-toggle" aria-label="Toggle Menu">☰</button>

        <h1>Dashboard Overview</h1>

        <input type="search" placeholder="Search records..." />
      </header>

      <section class="stats">
        <div class="stat-card">
          <h4>Total Drugs</h4>
          <p>120</p>
          <span>Available medicines</span>
        </div>

        <div class="stat-card">
          <h4>Total Customers</h4>
          <p>85</p>
          <span>Registered customers</span>
        </div>

        <div class="stat-card">
          <h4>Total Suppliers</h4>
          <p>12</p>
          <span>Active suppliers</span>
        </div>

        <div class="stat-card highlight">
          <h4>Total Sales</h4>
          <p>₵230.00</p>
          <span>Today’s revenue</span>
        </div>
      </section>

      <!-- Middle Section -->
      <section class="dashboard-grid">
        <div class="panel">
          <h3>Recent Sales</h3>
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Drug</th>
                <th>Qty</th>
                <th>Amount</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
             
              <?php while ($row = $result->fetch_assoc()) { ?>
      <tr>
        <td><?= htmlspecialchars($row['customer_name']) ?></td>
        <td><?= htmlspecialchars($row['drug_name']) ?></td>
        <td><?= $row['quantity'] ?></td>
        <td>₵<?= number_format($row['total_amount'], 2) ?></td>
        <td>
          <a href="?delete=<?= $row['id'] ?>"
             onclick="return confirm('Delete this sale?')">
            <i class="fas fa-trash delete-btn"></i>
          </a>
        </td>
      </tr>
    <?php } ?>
            </tbody>
          </table>
        </div>
        <div class="panel alert">
          <h3>Low Stock Alerts</h3>
          <ul>
            <li>Amoxicillin – 5 left</li>
            <li>Cough Syrup – 3 left</li>
            <li>Vitamin C – 8 left</li>
          </ul>
        </div>
      </section>
    </main>
    <script src="script.js"></script>
  </body>
</html>
