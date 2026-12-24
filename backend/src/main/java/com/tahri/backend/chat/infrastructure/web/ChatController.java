package com.tahri.backend.chat.infrastructure.web;

import com.tahri.backend.chat.application.port.in.AskQuestionUseCase;
import com.tahri.backend.chat.domain.Question;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.tahri.backend.chat.infrastructure.web.ChatRequest;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;


@Tag(name = "Chat", description = "Questions sur le CV")
@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final AskQuestionUseCase askQuestion;

    public ChatController(AskQuestionUseCase askQuestion) {
        this.askQuestion = askQuestion;
    }

    @Operation(summary = "Poser une question",
            description = "Répond à partir du CV, avec le modèle d'IA")
    @PostMapping
    public ChatResponse chat(@Valid @RequestBody ChatRequest request) {
        var answer = askQuestion.ask(new Question(request.message()));
        return new ChatResponse(answer.text());
    }
}