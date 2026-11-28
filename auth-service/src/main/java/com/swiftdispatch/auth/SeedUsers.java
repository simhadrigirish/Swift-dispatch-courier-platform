package com.swiftdispatch.auth;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
@Configuration public class SeedUsers {
 @Bean CommandLineRunner seedDemoUsers(UserRepository repo,PasswordEncoder encoder){return args->{
  if(repo.findByEmailIgnoreCase("admin@swiftdispatch.com").isEmpty())repo.save(new UserAccount("admin@swiftdispatch.com","Operations Admin",encoder.encode("Admin123!"),"ADMIN"));
  if(repo.findByEmailIgnoreCase("customer@swiftdispatch.com").isEmpty())repo.save(new UserAccount("customer@swiftdispatch.com","Alex Morgan",encoder.encode("Demo123!"),"CUSTOMER"));
 };}
}