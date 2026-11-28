package com.swiftdispatch.gateway;
import com.swiftdispatch.security.JwtService;
import org.springframework.boot.SpringApplication;import org.springframework.boot.autoconfigure.SpringBootApplication;import org.springframework.context.annotation.Import;
@SpringBootApplication @Import(JwtService.class)
public class ApiGatewayApplication { public static void main(String[] args) { SpringApplication.run(ApiGatewayApplication.class,args); } }