package com.swiftdispatch.gateway;

import com.swiftdispatch.security.JwtService;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

@Component
public class JwtGatewayFilter implements GlobalFilter, Ordered {
    private final JwtService jwt;
    public JwtGatewayFilter(JwtService jwt) { this.jwt = jwt; }
    @Override public int getOrder() { return -100; }
    @Override public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        if (exchange.getRequest().getMethod() == org.springframework.http.HttpMethod.OPTIONS) return chain.filter(exchange);
        String path = exchange.getRequest().getURI().getPath();
        if (path.startsWith("/api/auth/") || path.equals("/actuator/health")) return chain.filter(exchange);
        String header = exchange.getRequest().getHeaders().getFirst("Authorization");
        if (header == null || !header.startsWith("Bearer ") || !jwt.valid(header.substring(7))) {
            exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
            return exchange.getResponse().setComplete();
        }
        var claims = jwt.parse(header.substring(7));
        String role = claims.get("role", String.class);
        if (path.startsWith("/api/admin/") && !"ADMIN".equalsIgnoreCase(role)) {
            exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
            return exchange.getResponse().setComplete();
        }
        return chain.filter(exchange);
    }
}