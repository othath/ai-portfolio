package com.tahri.backend.chat.infrastructure;


import com.tahri.backend.chat.application.AskQuestionService;
import com.tahri.backend.chat.application.port.in.AskQuestionUseCase;
import com.tahri.backend.chat.application.port.out.AnswerGenerator;
import com.tahri.backend.chat.application.port.out.CvProvider;
import com.tahri.backend.chat.infrastructure.ai.SpringAiAnswerGenerator;
import com.tahri.backend.chat.infrastructure.cv.ClasspathCvProvider;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

/*
@Configuration
public class ChatConfig {

    @Bean
    CvProvider cvProvider(@Value("classpath:cv.md") Resource cv) {
        return new ClasspathCvProvider(cv);
    }

    @Bean
    AnswerGenerator answerGenerator(ChatClient.Builder builder,
                                    @Value("classpath:prompts/rules.md") Resource rules) throws IOException {
        return new SpringAiAnswerGenerator(
                builder.build(), rules.getContentAsString(StandardCharsets.UTF_8));
    }

    @Bean
    AskQuestionUseCase askQuestionUseCase(CvProvider cvProvider, AnswerGenerator answerGenerator) {
        return new AskQuestionService(cvProvider, answerGenerator);
    }
}
 */
