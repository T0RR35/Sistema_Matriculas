package com.example.SGM.controller;

import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.SGM.model.Usuario;
import com.example.SGM.services.AuthService;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String login = body.get("login");
        String senha = body.get("senha");
        if (login == null || login.isBlank() || senha == null || senha.isBlank()) {
            return ResponseEntity.badRequest().body("Informe login e senha.");
        }
        Usuario usuario = authService.login(login, senha);
        if (usuario == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Login ou senha inválidos.");
        }
        return ResponseEntity.ok(usuario);
    }
}
