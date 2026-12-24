package com.tahri.backend.chat.infrastructure.ai;

import com.tahri.backend.chat.domain.Answer;
import com.tahri.backend.chat.application.port.out.AnswerGenerator;
import com.tahri.backend.chat.domain.Question;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.client.advisor.SimpleLoggerAdvisor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.core.io.Resource;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Component
public class SpringAiAnswerGenerator implements AnswerGenerator {

    private static final Logger log = LoggerFactory.getLogger(SpringAiAnswerGenerator.class);

    private final ChatClient chatClient;
    private final String rules;

    public SpringAiAnswerGenerator(ChatClient.Builder builder, @Value("classpath:prompts/rules.md") Resource  rules) throws IOException {
        this.chatClient = builder
                .defaultAdvisors(new SimpleLoggerAdvisor()) // intercepte chaque appel et écrit la requête et la réponse avec la prompt poru savori si contient mon cv et rules
                .build();
        this.rules = rules.getContentAsString(StandardCharsets.UTF_8);
    }

    @Override
    public Answer generate(Question question, String cv) {
        return new Answer(chatClient.prompt()
                .system(rules  + "\n\nCV :\n" + cv)
                .user(question.text())
                .call()
                .content());
    }
}
