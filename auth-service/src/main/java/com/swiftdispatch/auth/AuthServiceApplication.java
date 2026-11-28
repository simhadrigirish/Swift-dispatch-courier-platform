package com.swiftdispatch.auth;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication(scanBasePackages={"com.swiftdispatch.auth","com.swiftdispatch.security"})
public class AuthServiceApplication { public static void main(String[] args){SpringApplication.run(AuthServiceApplication.class,args);} }