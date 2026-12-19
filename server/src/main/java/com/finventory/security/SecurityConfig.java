package com.finventory.security;

import jakarta.servlet.DispatcherType;
import org.springframework.boot.security.autoconfigure.actuate.web.servlet.EndpointRequest;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.header.writers.ReferrerPolicyHeaderWriter.ReferrerPolicy;
import org.springframework.security.web.servlet.util.matcher.PathPatternRequestMatcher;
import org.springframework.security.web.util.matcher.AndRequestMatcher;
import org.springframework.security.web.util.matcher.DispatcherTypeRequestMatcher;

@Configuration(proxyBeanMethods = false)
class SecurityConfig {

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        var paths = PathPatternRequestMatcher.withDefaults();
        var errorDispatch = new AndRequestMatcher(
                new DispatcherTypeRequestMatcher(DispatcherType.ERROR), paths.matcher("/error"));
        var health = new AndRequestMatcher(
                paths.matcher(HttpMethod.GET, "/actuator/health"), EndpointRequest.to("health"));
        String[] spa = {"/", "/index.html",
                "/assets/{file:[a-zA-Z0-9_-]+\\.(?:js|css|woff2)}"};

        return http
                .authorizeHttpRequests(requests -> requests
                        .requestMatchers(errorDispatch, health).permitAll()
                        .requestMatchers(HttpMethod.GET, spa).permitAll()
                        .requestMatchers(HttpMethod.HEAD, spa).permitAll()
                        .anyRequest().denyAll())
                .headers(headers -> headers
                        .contentSecurityPolicy(policy -> policy.policyDirectives(
                                "default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"))
                        .referrerPolicy(policy -> policy.policy(ReferrerPolicy.NO_REFERRER))
                        .permissionsPolicyHeader(policy -> policy.policy("camera=(), microphone=(), geolocation=()")))
                .build();
    }
}
