package com.healthcare;

import com.sun.net.httpserver.Headers;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import com.healthcare.Controller.DoctorController;
import com.healthcare.Controller.PatientController;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;

public class HealthcareApplication {

    public static void main(String[] args) throws Exception {
        DoctorController doctorController = new DoctorController();
        PatientController patientController = new PatientController();

        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);

        server.createContext("/api/doctors", exchange -> {
            handleCors(exchange);
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(204, -1);
                exchange.close();
                return;
            }
            if (!"GET".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendJson(exchange, "{\"message\":\"Method not allowed\"}", 405);
                return;
            }
            sendJson(exchange, doctorController.getDoctors(), 200);
        });

        server.createContext("/api/patients", exchange -> {
            handleCors(exchange);
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(204, -1);
                exchange.close();
                return;
            }
            if (!"GET".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendJson(exchange, "{\"message\":\"Method not allowed\"}", 405);
                return;
            }
            sendJson(exchange, patientController.getPatients(), 200);
        });
server.createContext("/api/appointments", exchange -> {
    handleCors(exchange);

    try {
        if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
            exchange.sendResponseHeaders(204, -1);
            exchange.close();
            return;
        }

        if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
            sendJson(exchange, "{\"message\":\"Method not allowed\"}", 405);
            return;
        }

        System.out.println("Appointment POST received");

        sendJson(
            exchange,
            "{\"message\":\"Appointment booked successfully\"}",
            200
        );

    } catch (Exception e) {
        e.printStackTrace();

        String error = "{\"message\":\"Server error\"}";
        byte[] bytes = error.getBytes(StandardCharsets.UTF_8);

        exchange.sendResponseHeaders(500, bytes.length);

        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }

        exchange.close();
    }
});

        server.start();
        System.out.println("Server started on http://localhost:8080");
    }

    private static void handleCors(HttpExchange exchange) {
        Headers headers = exchange.getResponseHeaders();
        headers.add("Access-Control-Allow-Origin", "*");
        headers.add("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        headers.add("Access-Control-Allow-Headers", "Content-Type");
        headers.add("Content-Type", "application/json; charset=UTF-8");
    }

    private static void sendJson(HttpExchange exchange, String response, int code) throws IOException {
        byte[] bytes = response.getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(code, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
        exchange.close();
    }
}