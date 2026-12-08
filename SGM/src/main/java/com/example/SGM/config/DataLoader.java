package com.example.SGM.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import com.example.SGM.model.Curso;
import com.example.SGM.model.Curriculo;
import com.example.SGM.model.Disciplina;
import com.example.SGM.model.Matricula;
import com.example.SGM.model.Usuario;
import com.example.SGM.repository.CursoRepository;
import com.example.SGM.repository.CurriculoRepository;
import com.example.SGM.repository.DisciplinaRepository;
import com.example.SGM.repository.MatriculaRepository;
import com.example.SGM.repository.UsuarioRepository;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {
    private final UsuarioRepository usuarioRepository;
    private final CursoRepository cursoRepository;
    private final DisciplinaRepository disciplinaRepository;
    private final CurriculoRepository curriculoRepository;
    private final MatriculaRepository matriculaRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public DataLoader(UsuarioRepository usuarioRepository, CursoRepository cursoRepository,
            DisciplinaRepository disciplinaRepository, CurriculoRepository curriculoRepository,
            MatriculaRepository matriculaRepository, BCryptPasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.cursoRepository = cursoRepository;
        this.disciplinaRepository = disciplinaRepository;
        this.curriculoRepository = curriculoRepository;
        this.matriculaRepository = matriculaRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (usuarioRepository.count() > 0) {
            return;
        }

        Usuario secretaria = criarUsuario("Secretaria Acadêmica", "admin", "123", "SECRETARIA", null, "Secretaria");
        Usuario prof = criarUsuario("Professor Teste", "prof", "123", "PROFESSOR", null, "Computação");
        Usuario prof2 = criarUsuario("Professora Helena", "helena", "123", "PROFESSOR", null, "Matemática");

        List<Usuario> alunos = new ArrayList<>();
        alunos.add(criarUsuario("Aluno Teste", "aluno", "123", "ALUNO", "2026001", null));
        alunos.add(criarUsuario("Ana Souza", "ana", "123", "ALUNO", "2026002", null));
        alunos.add(criarUsuario("Bruno Lima", "bruno", "123", "ALUNO", "2026003", null));
        alunos.add(criarUsuario("Carla Mendes", "carla", "123", "ALUNO", "2026004", null));
        alunos.add(criarUsuario("Diego Alves", "diego", "123", "ALUNO", "2026005", null));

        Curso software = new Curso();
        software.setNome("Engenharia de Software");
        software.setCreditos(240);
        software = cursoRepository.save(software);

        Curso computacao = new Curso();
        computacao.setNome("Ciência da Computação");
        computacao.setCreditos(240);
        computacao = cursoRepository.save(computacao);

        Disciplina d1 = criarDisciplina("ESW101", "Matemática Discreta", 4, software.getId(), prof2.getId());
        Disciplina d2 = criarDisciplina("ESW102", "Programação I", 4, software.getId(), prof.getId());
        Disciplina d3 = criarDisciplina("ESW201", "Estruturas de Dados", 4, software.getId(), prof.getId());
        Disciplina d4 = criarDisciplina("ESW202", "Banco de Dados", 4, software.getId(), prof.getId());
        Disciplina d5 = criarDisciplina("CCO101", "Algoritmos", 4, computacao.getId(), prof.getId());
        Disciplina d6 = criarDisciplina("CCO102", "Cálculo I", 4, computacao.getId(), prof2.getId());

        software.getDisciplinaIds().addAll(List.of(d1.getId(), d2.getId(), d3.getId(), d4.getId()));
        cursoRepository.save(software);
        computacao.getDisciplinaIds().addAll(List.of(d5.getId(), d6.getId()));
        cursoRepository.save(computacao);

        Curriculo curriculo = new Curriculo();
        curriculo.setSemestre("2026.1");
        curriculo.setSecretariaId(secretaria.getId());
        curriculo.setDisciplinaIds(new ArrayList<>(List.of(
                d1.getId(), d2.getId(), d3.getId(), d4.getId(), d5.getId(), d6.getId())));
        curriculo.setPeriodoMatriculaAberto(true);
        curriculo = curriculoRepository.save(curriculo);

        // Matrículas de exemplo para o professor já visualizar alunos nas disciplinas.
        matricularSeed(alunos.get(0), d1, curriculo.getId(), true);
        matricularSeed(alunos.get(1), d1, curriculo.getId(), true);
        matricularSeed(alunos.get(2), d1, curriculo.getId(), true);
        matricularSeed(alunos.get(0), d2, curriculo.getId(), false);
        matricularSeed(alunos.get(1), d2, curriculo.getId(), false);

        System.out.println("SEED: dados criados. Login admin/123, aluno/123, prof/123");
    }

    private Usuario criarUsuario(String nome, String login, String senha, String tipo, String ra, String departamento) {
        Usuario u = new Usuario();
        u.setNome(nome);
        u.setLogin(login);
        u.setSenha(passwordEncoder.encode(senha));
        u.setTipo(tipo);
        u.setRa(ra);
        u.setDepartamento(departamento);
        return usuarioRepository.save(u);
    }

    private Disciplina criarDisciplina(String codigo, String nome, int creditos, String cursoId, String professorId) {
        Disciplina d = new Disciplina();
        d.setCodigo(codigo);
        d.setNome(nome);
        d.setCreditos(creditos);
        d.setAtiva(false);
        d.setCursoId(cursoId);
        d.setProfessorId(professorId);
        return disciplinaRepository.save(d);
    }

    private void matricularSeed(Usuario aluno, Disciplina disciplina, String curriculoId, boolean obrigatoria) {
        Matricula m = new Matricula();
        m.setAlunoId(aluno.getId());
        m.setDisciplinaId(disciplina.getId());
        m.setCurriculoId(curriculoId);
        m.setObrigatoria(obrigatoria);
        m.setData(LocalDateTime.now());
        m.setSituacao("ATIVA");
        m = matriculaRepository.save(m);
        disciplina.getMatriculaIds().add(m.getId());
        disciplinaRepository.save(disciplina);
    }
}
