package com.tahri.backend.chat.infrastructure.web;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChatRequest(
        @Schema(description = "La question du visiteur", example = "Connaît-il Java ?")
        @NotBlank @Size(max = 500) String message) {}