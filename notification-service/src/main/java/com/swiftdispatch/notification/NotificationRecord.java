package com.swiftdispatch.notification;
import jakarta.persistence.*;import java.time.Instant;
@Entity @Table(name="notifications") public class NotificationRecord {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @Column(nullable=false) public String recipientEmail;
 @Column(nullable=false) public String trackingNumber;
 @Column(nullable=false) public String title;
 @Column(length=1200) public String body;
 @Column(nullable=false) public Instant createdAt=Instant.now();
 public NotificationRecord(){}
 public NotificationRecord(String email,String id,String title,String body){this.recipientEmail=email;this.trackingNumber=id;this.title=title;this.body=body;this.createdAt=Instant.now();}
}