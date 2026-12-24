package com.tahri.backend.chat.application;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.tahri.backend.chat.domain.Answer;
import com.tahri.backend.chat.domain.Question;
import org.junit.jupiter.api.Test;

class AskQuestionServiceTest {

    @Test
    void transmet_la_question_et_le_cv() {
        var service = new AskQuestionService(
                () -> "Java, Spring",
                (question, cv) -> new Answer(question.text() + " | " + cv));

        assertEquals("Java ? | Java, Spring", service.ask(new Question("Java ?")).text());
    }
}
