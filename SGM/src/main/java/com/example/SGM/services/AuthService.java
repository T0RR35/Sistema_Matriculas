package com.example.SGM.services;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import com.example.SGM.model.Usuario;
import com.example.SGM.repository.UsuarioRepository;

@Service
public class AuthService {
    private final UsuarioRepository usuarioRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(UsuarioRepository usuarioRepository, BCryptPasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Usuario login(String login, String senha) {
        Usuario u = usuarioRepository.findByLogin(login).orElse(null);
        if (u == null) {
            return null;
        }
        if (!passwordEncoder.matches(senha, u.getSenha())) {
            return null;
        }
        return u;
    }
}