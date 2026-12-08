package com.example.SGM.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import com.example.SGM.model.Curso;
import com.example.SGM.model.Curriculo;
import com.example.SGM.model.Disciplina;
import com.example.SGM.model.Usuario;
import com.example.SGM.repository.CursoRepository;
import com.example.SGM.repository.CurriculoRepository;
import com.example.SGM.repository.DisciplinaRepository;
import com.example.SGM.repository.UsuarioRepository;
import java.util.ArrayList;
import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {
    private final UsuarioRepository usuarioRepository;
    private final CursoRepository cursoRepository;
    private final DisciplinaRepository disciplinaRepository;
    private final CurriculoRepository curriculoRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public DataLoader(UsuarioRepository usuarioRepository, CursoRepository cursoRepository, DisciplinaRepository disciplinaRepository, CurriculoRepository curriculoRepository, BCryptPasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.cursoRepository = cursoRepository;
        this.disciplinaRepository = disciplinaRepository;
        this.curriculoRepository = curriculoRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (usuarioRepository.count() > 0) {
            return;
        }
        Usuario sec = new Usuario();
        sec.setNome("Secretaria");
        sec.setLogin("admin");
        sec.setSenha(passwordEncoder.encode("123"));
        sec.setTipo("SECRETARIA");
        usuarioRepository.save(sec);

        Usuario aluno = new Usuario();
        aluno.setNome("Aluno Teste");
        aluno.setLogin("aluno");
        aluno.setSenha(passwordEncoder.encode("123"));
        aluno.setTipo("ALUNO");
        aluno.setRa("2026001");
        usuarioRepository.save(aluno);

        Usuario prof = new Usuario();
        prof.setNome("Professor Teste");
        prof.setLogin("prof");
        prof.setSenha(passwordEncoder.encode("123"));
        prof.setTipo("PROFESSOR");
        prof.setDepartamento("Computacao");
        usuarioRepository.save(prof);

        Curso curso = new Curso();
        curso.setNome("Engenharia de Software");
        curso.setCreditos(240);
        curso.setDisciplinaIds(new ArrayList<>());
        curso = cursoRepository.save(curso);

        Disciplina d1 = new Disciplina();
        d1.setCodigo("D1");
        d1.setNome("Matematica");
        d1.setCreditos(4);
        d1.setAtiva(false);
        d1.setCursoId(curso.getId());
        d1 = disciplinaRepository.save(d1);

        Disciplina d2 = new Disciplina();
        d2.setCodigo("D2");
        d2.setNome("Programacao");
        d2.setCreditos(4);
        d2.setAtiva(false);
        d2.setCursoId(curso.getId());
        d2 = disciplinaRepository.save(d2);

        curso.getDisciplinaIds().add(d1.getId());
        curso.getDisciplinaIds().add(d2.getId());
        cursoRepository.save(curso);

        Curriculo c = new Curriculo();
        c.setSemestre("2026.1");
        c.setSecretariaId(sec.getId());
        List<String> discIds = new ArrayList<>();
        discIds.add(d1.getId());
        discIds.add(d2.getId());
        c.setDisciplinaIds(discIds);
        c.setPeriodoMatriculaAberto(true);
        curriculoRepository.save(c);

        System.out.println("SEED: dados criados. Login admin/123, aluno/123, prof/123");
    }
}