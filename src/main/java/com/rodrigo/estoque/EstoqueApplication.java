package com.rodrigo.estoque;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import com.rodrigo.estoque.entity.Usuario;
import com.rodrigo.estoque.repository.UsuarioRepository;

@SpringBootApplication
public class EstoqueApplication {

	public static void main(String[] args) {
		SpringApplication.run(EstoqueApplication.class, args);
	}


@Bean
public CommandLineRunner init(UsuarioRepository repository) {
    return args -> {
        if (repository.count() == 0) {
            Usuario admin = new Usuario();
            admin.setLogin("rodrigo");
            // ATENÇÃO: Se você NÃO configurou PasswordEncoder ainda, coloque a senha pura.
            // Se já configurou o BCrypt, use: new BCryptPasswordEncoder().encode("123")
            admin.setSenha("{noop}123"); 
            repository.save(admin);
            System.out.println(">>> Usuário 'rodrigo' criado com senha '123'");
        }
    };
}
}
