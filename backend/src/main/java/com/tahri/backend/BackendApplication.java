package com.tahri.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BackendApplication {

    public static void main(String[] args) {
        var context = SpringApplication.run(BackendApplication.class, args);
        var port = context.getEnvironment().getProperty("local.server.port", "8080");
        System.out.println("Backend démarré : http://localhost:" + port);
    }

}
