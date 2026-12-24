package com.tahri.backend.chat.application.port.in;

import com.tahri.backend.chat.domain.Answer;
import com.tahri.backend.chat.domain.Question;

public interface AskQuestionUseCase {
    Answer ask(Question question);
}
