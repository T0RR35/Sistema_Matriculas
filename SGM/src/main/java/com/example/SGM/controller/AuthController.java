package com.example.SGM.controller;

import java.util.Map;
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
    public Usuario login(@RequestBody Map<String, String> body) {
        String login = body.get("login");
        String senha = body.get("senha");
        return authService.login(login, senha);
    }
}