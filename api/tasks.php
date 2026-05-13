<?php
require_once '../includes/session.php';
require_once '../includes/db.php';

header('Content-Type: application/json');

$user_id = $_SESSION['user_id'];

// GET — return all tasks for this user
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->prepare("SELECT id, title, due_date, is_done FROM tasks WHERE user_id = ? ORDER BY due_date ASC");
    $stmt->execute([$user_id]);
    $tasks = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(['tasks' => $tasks]);
    exit;
}

// POST — toggle done
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $id = (int)($data['id'] ?? 0);

    $stmt = $pdo->prepare("SELECT is_done FROM tasks WHERE id = ? AND user_id = ?");
    $stmt->execute([$id, $user_id]);
    $task = $stmt->fetch();

    if (!$task) {
        echo json_encode(['success' => false]);
        exit;
    }

    $new = $task['is_done'] ? 0 : 1;
    $pdo->prepare("UPDATE tasks SET is_done = ? WHERE id = ? AND user_id = ?")->execute([$new, $id, $user_id]);
    echo json_encode(['success' => true, 'is_done' => $new]);
    exit;
}

// DELETE — delete a task
if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    $data = json_decode(file_get_contents('php://input'), true);
    $id = (int)($data['id'] ?? 0);
    $pdo->prepare("DELETE FROM tasks WHERE id = ? AND user_id = ?")->execute([$id, $user_id]);
    echo json_encode(['success' => true]);
    exit;
}

echo json_encode(['error' => 'invalid request']);