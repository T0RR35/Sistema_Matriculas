package com.example.SGM.services;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import com.example.SGM.model.Usuario;
import com.example.SGM.repository.UsuarioRepository;

@Service
public class UsuarioService {
    private final UsuarioRepository usuarioRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UsuarioService(UsuarioRepository usuarioRepository, BCryptPasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Usuario criar(Usuario u) {
        if (u.getNome() == null || u.getNome().isBlank()) {
            throw new IllegalArgumentException("Informe o nome do usuário.");
        }
        if (u.getLogin() == null || u.getLogin().isBlank()) {
            throw new IllegalArgumentException("Informe o login do usuário.");
        }
        if (u.getSenha() == null || u.getSenha().isBlank()) {
            throw new IllegalArgumentException("Informe a senha do usuário.");
        }
        if (usuarioRepository.findByLogin(u.getLogin()).isPresent()) {
            throw new IllegalArgumentException("Já existe um usuário com este login.");
        }
        u.setSenha(passwordEncoder.encode(u.getSenha()));
        return usuarioRepository.save(u);
    }

    public List<Usuario> listar() {
        return usuarioRepository.findAll();
    }

    public Usuario buscarPorId(String id) {
        return usuarioRepository.findById(id).orElse(null);
    }

    public Usuario atualizar(String id, Usuario dados) {
        Usuario u = usuarioRepository.findById(id).orElse(null);
        if (u == null) {
            return null;
        }
        if (dados.getNome() != null) u.setNome(dados.getNome());
        if (dados.getLogin() != null && !dados.getLogin().equals(u.getLogin())) {
            if (usuarioRepository.findByLogin(dados.getLogin()).isPresent()) {
                throw new IllegalArgumentException("Já existe um usuário com este login.");
            }
            u.setLogin(dados.getLogin());
        }
        if (dados.getSenha() != null && !dados.getSenha().isEmpty()) u.setSenha(passwordEncoder.encode(dados.getSenha()));
        if (dados.getTipo() != null) u.setTipo(dados.getTipo());
        if (dados.getRa() != null) u.setRa(dados.getRa());
        if (dados.getDepartamento() != null) u.setDepartamento(dados.getDepartamento());
        return usuarioRepository.save(u);
    }

    public void deletar(String id) {
        usuarioRepository.deleteById(id);
    }
}