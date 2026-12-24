package com.tahri.backend.chat.domain;

public record Question(String text) {
    public static final int MAX_LENGTH = 500;

    public Question {
        if (text == null || text.isBlank()) {
            throw new IllegalArgumentException("La question est vide");
        }
        text = text.strip();
        if (text.length() > MAX_LENGTH) {
            throw new IllegalArgumentException("La question est trop longue");
        }
    }
}
