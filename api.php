<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET");

$host = "localhost";
$db   = "medical_booking";
$user = "root";
$pass = "";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$db;charset=utf8mb4",
        $user,
        $pass,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
} catch (PDOException $e) {
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}

$action = $_GET['action'] ?? '';

/* ===================== تسجيل الدخول ===================== */
if ($action === "login") {
    $data = json_decode(file_get_contents("php://input"), true);

    $stmt = $pdo->prepare(
        "SELECT * FROM users WHERE email = ?"
    );
    $stmt->execute([$data['email']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($data['password'], $user['password'])) {
        unset($user['password']);
        echo json_encode($user);
    } else {
        http_response_code(401);
        echo json_encode(["error" => "Invalid login"]);
    }
}

/* ===================== تسجيل حساب ===================== */
elseif ($action === "register") {
    $data = json_decode(file_get_contents("php://input"), true);

    $stmt = $pdo->prepare(
        "INSERT INTO users (name,email,phone,password,register_date)
         VALUES (?,?,?,?,CURDATE())"
    );

    $stmt->execute([
        $data['name'],
        $data['email'],
        $data['phone'],
        password_hash($data['password'], PASSWORD_DEFAULT)
    ]);

    echo json_encode(["success" => true]);
}

/* ===================== جلب العيادات ===================== */
elseif ($action === "clinics") {
    $stmt = $pdo->query("SELECT * FROM clinics");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
}

/* ===================== جلب الأطباء حسب العيادة ===================== */
elseif ($action === "doctors") {
    $clinicId = $_GET['clinic_id'];
    $stmt = $pdo->prepare("SELECT * FROM doctors WHERE clinic_id=?");
    $stmt->execute([$clinicId]);
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
}

/* ===================== حجز موعد ===================== */
elseif ($action === "book") {
    $data = json_decode(file_get_contents("php://input"), true);
    try {
        $stmt = $pdo->prepare(
            "INSERT INTO appointments
            (patient_id,doctor_id,clinic_id,date,time,status,booking_number,
             patient_age,patient_city,chronic_diseases,disease_details,allergies,current_medications)
            VALUES (?,?,?,?,?,'مؤكد',?,?,?,?,?,?,?)"
        );

        $bookingNumber = "MB-" . date("Y") . "-" . rand(100,999);

        $stmt->execute([
            $data['patient_id'],
            $data['doctor_id'],
            $data['clinic_id'],
            $data['date'],
            $data['time'],
            $bookingNumber,
            $data['age'],
            $data['city'],
            $data['chronicDiseases'],
            $data['diseaseDetails'],
            $data['allergies'],
            $data['currentMedications']
        ]);

        echo json_encode(["success" => true, "bookingNumber" => $bookingNumber]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Booking failed: " . $e->getMessage()]);
    }
}

/* ===================== جلب مواعيد المستخدم ===================== */
elseif ($action === "myAppointments") {
    $userId = $_GET['user_id'];
    try {
        $stmt = $pdo->prepare(
            "SELECT a.*, d.name AS doctorName, c.name AS clinicName
             FROM appointments a
             JOIN doctors d ON a.doctor_id = d.id
             JOIN clinics c ON a.clinic_id = c.id
             WHERE patient_id=?"
        );
        $stmt->execute([$userId]);
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Fetch appointments failed: " . $e->getMessage()]);
    }
}

/* ===================== Seed DB with defaults ===================== */
elseif ($action === "seed") {
    try {
        // Only insert if tables are empty
        $counts = [];
        foreach (['clinics','doctors','users'] as $t) {
            $stmt = $pdo->query("SELECT COUNT(*) AS c FROM `" . $t . "`");
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            $counts[$t] = (int)$row['c'];
        }

        // Seed clinics
        if ($counts['clinics'] === 0) {
            $stmt = $pdo->prepare("INSERT INTO clinics (id,name,description,location,icon) VALUES (?,?,?,?,?)");
            $clinics = [
                [1,'عيادة القلب','متخصصة في أمراض القلب والشرايين','المستشفى التخصصي - الطابق الثالث','fas fa-heartbeat'],
                [2,'عيادة العيون','متخصصة في أمراض العيون والجراحات','المستشفى التخصصي - الطابق الثاني','fas fa-eye'],
                [3,'عيادة الأسنان','متخصصة في علاج وتجميل الأسنان','المستشفى التخصصي - الطابق الأول','fas fa-tooth'],
                [4,'عيادة الجلدية','متخصصة في الأمراض الجلدية والعلاجات','المستشفى التخصصي - الطابق الرابع','fas fa-allergies'],
                [5,'عيادة الأطفال','متخصصة في صحة وعلاج الأطفال','المستشفى التخصصي - الطابق الأول','fas fa-baby'],
                [6,'عيادة الباطنة','متخصصة في الأمراض الباطنية العامة','المستشفى التخصصي - الطابق الثاني','fas fa-stethoscope']
            ];
            foreach ($clinics as $c) $stmt->execute($c);
        }

        // Seed doctors
        if ($counts['doctors'] === 0) {
            $stmt = $pdo->prepare("INSERT INTO doctors (id,clinic_id,name,specialty,experience,room,available_days,working_hours) VALUES (?,?,?,?,?,?,?,?)");
            $doctors = [
                [101,1,'د. أحمد محمد','أمراض القلب','15 سنة','305','0,1,2,3,4,5','09:00,10:00,11:00,12:00,13:00,14:00,15:00,16:00'],
                [102,1,'د. سارة الخالد','قسطرة القلب','10 سنوات','306','0,2,4','09:00,10:00,11:00,12:00,13:00'],
                [201,2,'د. فاطمة أحمد','جراحة العيون','12 سنة','205','0,3','09:00,10:00,11:00,12:00,13:00'],
                [301,3,'د. علي حسين','تقويم الأسنان','14 سنة','105','2,5','09:00,10:00,11:00,12:00,13:00'],
                [401,4,'د. ماجد القحطاني','الأمراض الجلدية','11 سنة','405','1,4','09:00,10:00,11:00,12:00,13:00'],
                [501,5,'د. ياسر فاروق','طب الأطفال','16 سنة','105','0,3','09:00,10:00,11:00,12:00,13:00'],
                [601,6,'د. وليد ناصر','الباطنية العامة','18 سنة','205','2,5','09:00,10:00,11:00,12:00,13:00']
            ];
            foreach ($doctors as $d) $stmt->execute($d);
        }

        // Seed default user
        if ($counts['users'] === 0) {
            $password = password_hash('123456', PASSWORD_DEFAULT);
            $stmt = $pdo->prepare("INSERT INTO users (id,name,email,phone,password,role,register_date) VALUES (?,?,?,?,?,?,CURDATE())");
            $stmt->execute([1,'محمد أحمد','mohamed@gmail.com','0123456789',$password,'patient']);
        }

        echo json_encode(['success' => true, 'message' => 'Seed completed']);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Seed failed: ' . $e->getMessage()]);
    }
}

/* ===================== Debug counts ===================== */
elseif ($action === "debugCounts") {
    try {
        $counts = [];
        $tables = ['users','doctors','clinics','appointments'];
        foreach ($tables as $t) {
            $stmt = $pdo->query("SELECT COUNT(*) AS c FROM `" . $t . "`");
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            $counts[$t] = (int)$row['c'];
        }
        echo json_encode(['success' => true, 'counts' => $counts]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Debug failed: " . $e->getMessage()]);
    }
}

/* ===================== Delete appointment ===================== */
elseif ($action === "deleteAppointment") {
    $data = json_decode(file_get_contents("php://input"), true);
    if (!isset($data['appointment_id'])) {
        http_response_code(400);
        echo json_encode(["error" => "appointment_id required"]);
        exit;
    }
    try {
        $stmt = $pdo->prepare("DELETE FROM appointments WHERE id = ?");
        $stmt->execute([$data['appointment_id']]);
        echo json_encode(["success" => true]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Delete failed: " . $e->getMessage()]);
    }
}

else {
    echo json_encode(["error" => "Invalid action"]);
}
