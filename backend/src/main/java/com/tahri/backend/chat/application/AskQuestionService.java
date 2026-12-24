package com.tahri.backend.chat.application;

import com.tahri.backend.chat.application.port.in.AskQuestionUseCase;
import com.tahri.backend.chat.domain.Answer;
import com.tahri.backend.chat.application.port.out.AnswerGenerator;
import com.tahri.backend.chat.application.port.out.CvProvider;
import com.tahri.backend.chat.domain.Question;
import org.springframework.stereotype.Service;

@Service
public class AskQuestionService implements AskQuestionUseCase {

    private final CvProvider cvProvider;
    private final AnswerGenerator answerGenerator;

    public AskQuestionService(CvProvider cvProvider, AnswerGenerator answerGenerator) {
        this.cvProvider = cvProvider;
        this.answerGenerator = answerGenerator;
    }

    @Override
    public Answer ask(Question question) {
        return answerGenerator.generate(question, cvProvider.load());
    }
}