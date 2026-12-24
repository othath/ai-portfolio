package com.tahri.backend.chat.domain;

public record Answer(String text) {
    public Answer {
        if (text == null || text.isBlank()) {
            throw new IllegalArgumentException("La réponse est vide");
        }
    }
}

