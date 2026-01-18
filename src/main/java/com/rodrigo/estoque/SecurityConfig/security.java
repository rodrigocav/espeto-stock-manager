package com.rodrigo.estoque.SecurityConfig;


import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import static org.springframework.security.config.Customizer.withDefaults;

@Configuration
@EnableWebSecurity
public class security {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            // 1. Desabilita o CSRF para que o DELETE e PUT funcionem sem o token
            .csrf(csrf -> csrf.disable()) 
            
            // 2. Configura as permissões
            .authorizeHttpRequests(auth -> auth
                .anyRequest().authenticated() // Exige login para tudo
            )
            
            // 3. Habilita o formulário de login e o HTTP Basic (útil para testes)
            .formLogin(withDefaults())
            .httpBasic(withDefaults());

        return http.build();
    }
}