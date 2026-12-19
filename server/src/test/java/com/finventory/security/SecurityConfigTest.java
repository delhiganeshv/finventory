package com.finventory.security;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.head;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest
@Import({SecurityConfig.class, SecurityConfigTest.WebSecurityConfiguration.class})
class SecurityConfigTest {

    @Autowired
    private MockMvc mvc;

    @ParameterizedTest
    @ValueSource(strings = {"/api", "/api/unknown", "/api/index.html", "/api/assets/index-Test.js",
            "/actuator/health", "/actuator/env", "/error", "/unknown", "/assets/index-Test.js.map",
            "/api/assets/inter-Test.woff2", "/assets/inter-Test.woff2.map", "/unknown.woff2"})
    void deniesUnauthenticatedAccess(String path) throws Exception {
        mvc.perform(get(path).accept("text/html")).andExpect(status().isForbidden());
    }

    @Test
    void neverAllowsWritesToApiOrSpa() throws Exception {
        mvc.perform(post("/api/unknown").with(csrf())).andExpect(status().isForbidden());
        mvc.perform(post("/index.html").with(csrf())).andExpect(status().isForbidden());
        mvc.perform(post("/assets/inter-Test.woff2").with(csrf())).andExpect(status().isForbidden());
        mvc.perform(put("/assets/inter-Test.woff2").with(csrf())).andExpect(status().isForbidden());
    }

    @Test
    void preservesMissingAssetStatusAndSecurityHeaders() throws Exception {
        mvc.perform(head("/assets/index-Test.js"))
                .andExpect(status().isNotFound())
                .andExpect(header().string("X-Content-Type-Options", "nosniff"))
                .andExpect(header().string("Referrer-Policy", "no-referrer"));
    }

    @Test
    void allowsOnlyPublicFontAssetReads() throws Exception {
        mvc.perform(get("/assets/inter-Test.woff2")).andExpect(status().isNotFound());
        mvc.perform(head("/assets/inter-Test.woff2")).andExpect(status().isNotFound());
    }

    @TestConfiguration(proxyBeanMethods = false)
    @EnableWebSecurity
    static class WebSecurityConfiguration {
    }
}
