package com.chefdesk;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

/**
 * ChefDeskApplication
 */
@SpringBootApplication
@ConfigurationPropertiesScan
public class ChefDeskApplication {
    public static void main(String[] args) {
        SpringApplication.run(ChefDeskApplication.class, args);
    }
}

