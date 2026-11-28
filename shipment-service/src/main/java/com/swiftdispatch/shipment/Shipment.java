package com.swiftdispatch.shipment;
import jakarta.persistence.*;
import java.time.Instant;
@Entity @Table(name="shipments") public class Shipment {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @Column(nullable=false,unique=true) public String trackingNumber;
 @Column(nullable=false) public String senderEmail;
 public String senderName; public String senderPhone; public String receiverName; public String receiverPhone;
 @Column(nullable=false) public String origin; @Column(nullable=false) public String destination;
 @Column(length=1000) public String pickupAddress; @Column(length=1000) public String deliveryAddress;
 public String packageDescription; public String serviceLevel;
 @Column(nullable=false) public String status="Processing";
 public String currentLocation; public int progress=10;
 public Instant createdAt=Instant.now();
 public Shipment(){}
}