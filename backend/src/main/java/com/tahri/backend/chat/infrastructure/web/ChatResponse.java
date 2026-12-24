package com.tahri.backend.chat.infrastructure.web;

import io.swagger.v3.oas.annotations.media.Schema;

public record ChatResponse(@Schema(description = "La réponse de l'assistant") String answer) {}