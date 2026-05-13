<?php if (session_status() === PHP_SESSION_NONE) session_start(); ?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Petally 🌸</title>
  <link rel="stylesheet" href="/petally/assets/style.css">
</head>
<body>
<nav class="navbar">
  <a class="navbar-brand" href="/petally/dashboard.php">Petally</a>
  <div class="navbar-links">
    <a href="/petally/dashboard.php">Dashboard</a>
    <a href="/petally/tasks.php">Tasks</a>
    <a href="/petally/calendar.php">Calendar</a>
    <a href="/petally/journal.php">Journal</a>
    <a href="/petally/logout.php" class="logout">Logout</a>
  </div>
</nav>