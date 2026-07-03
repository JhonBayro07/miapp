<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");

require_once "conexion.php";

$metodo = $_SERVER["REQUEST_METHOD"];

switch ($metodo) {

    case "GET":
        $sql = "SELECT * FROM usuarios";
        $stmt = $conexion->prepare($sql);
        $stmt->execute();
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
        break;

    case "POST":
        $datos = json_decode(file_get_contents("php://input"), true);

        $sql = "INSERT INTO usuarios (nombre, apePaterno, apeMaterno, `user`, `password`, estado)
                VALUES (:nombre, :apePaterno, :apeMaterno, :user, :password, :estado)";

        $stmt = $conexion->prepare($sql);
        $stmt->execute([
            ":nombre" => $datos["nombre"],
            ":apePaterno" => $datos["apePaterno"],
            ":apeMaterno" => $datos["apeMaterno"],
            ":user" => $datos["user"],
            ":password" => $datos["password"],
            ":estado" => $datos["estado"]
        ]);

        echo json_encode(["mensaje" => "Usuario registrado correctamente"]);
        break;

    case "PUT":
        $datos = json_decode(file_get_contents("php://input"), true);

        $sql = "UPDATE usuarios 
                SET nombre = :nombre,
                    apePaterno = :apePaterno,
                    apeMaterno = :apeMaterno,
                    `user` = :user,
                    `password` = :password,
                    estado = :estado
                WHERE id = :id";

        $stmt = $conexion->prepare($sql);
        $stmt->execute([
            ":id" => $datos["id"],
            ":nombre" => $datos["nombre"],
            ":apePaterno" => $datos["apePaterno"],
            ":apeMaterno" => $datos["apeMaterno"],
            ":user" => $datos["user"],
            ":password" => $datos["password"],
            ":estado" => $datos["estado"]
        ]);

        echo json_encode(["mensaje" => "Usuario actualizado correctamente"]);
        break;

    case "DELETE":
        $datos = json_decode(file_get_contents("php://input"), true);

        $sql = "DELETE FROM usuarios WHERE id = :id";
        $stmt = $conexion->prepare($sql);
        $stmt->execute([
            ":id" => $datos["id"]
        ]);

        echo json_encode(["mensaje" => "Usuario eliminado correctamente"]);
        break;

    default:
        echo json_encode(["mensaje" => "Método no permitido"]);
        break;
}
?>