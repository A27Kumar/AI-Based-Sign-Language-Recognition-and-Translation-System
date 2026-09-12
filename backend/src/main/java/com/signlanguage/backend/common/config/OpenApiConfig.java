package com.signlanguage.backend.common.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI signLanguageApi() {

        return new OpenAPI()
                .info(
                        new Info()
                                .title("Indian Sign Language Recognition API")
                                .description("REST APIs for Indian-Based Sign Language Recognition and Translation System")
                                .version("1.0.0")
                                .contact(
                                        new Contact()
                                                .name("Aryan Kumar")
                                                .email("aryankumar7898084585@gmail.com")
                                )
                );
    }
}
