package com.tahri.backend.chat.application.port.out;

import com.tahri.backend.chat.domain.Answer;
import com.tahri.backend.chat.domain.Question;

public interface AnswerGenerator {
    Answer generate(Question question, String cv);
}

