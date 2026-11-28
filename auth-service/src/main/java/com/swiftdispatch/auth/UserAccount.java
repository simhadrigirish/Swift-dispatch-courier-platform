package com.swiftdispatch.auth;
import jakarta.persistence.*;
@Entity @Table(name="users") public class UserAccount {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @Column(nullable=false,unique=true) public String email;
 @Column(nullable=false) public String name;
 @Column(nullable=false) public String passwordHash;
 @Column(nullable=false) public String role;
 public UserAccount() {}
 public UserAccount(String email,String name,String passwordHash,String role){this.email=email;this.name=name;this.passwordHash=passwordHash;this.role=role;}
}