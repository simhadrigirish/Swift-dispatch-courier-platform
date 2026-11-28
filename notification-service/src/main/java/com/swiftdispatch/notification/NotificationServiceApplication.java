package com.swiftdispatch.notification;
import org.springframework.boot.SpringApplication;import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication(scanBasePackages={"com.swiftdispatch.notification","com.swiftdispatch.security"})
public class NotificationServiceApplication { public static void main(String[] args){SpringApplication.run(NotificationServiceApplication.class,args);} }