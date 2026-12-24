package com.tahri.backend.chat.infrastructure.cv;

import com.tahri.backend.chat.application.port.out.CvProvider;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;

@Component

public class ClasspathCvProvider implements CvProvider {

    private final Resource resource;
    private static final Logger log = LoggerFactory.getLogger(ClasspathCvProvider.class);

    public ClasspathCvProvider(@Value("classpath:cv.md") Resource resource) {
        this.resource = resource;
    }

    @Override
    public String load() {
        try {
            return resource.getContentAsString(StandardCharsets.UTF_8);
        } catch (IOException e) {
            throw new UncheckedIOException("CV illisible", e);
        }
    }
}