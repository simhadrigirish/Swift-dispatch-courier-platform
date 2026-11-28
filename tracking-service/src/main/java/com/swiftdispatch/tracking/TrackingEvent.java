package com.swiftdispatch.tracking;
import jakarta.persistence.*;import java.time.Instant;
@Entity @Table(name="tracking_events") public class TrackingEvent {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @Column(nullable=false) public String trackingNumber;
 @Column(nullable=false) public String status;
 @Column(nullable=false) public String location;
 public String note; @Column(nullable=false) public String updatedBy;
 @Column(nullable=false) public Instant createdAt=Instant.now();
 public TrackingEvent(){}
 public TrackingEvent(String id,String status,String location,String note,String by){this.trackingNumber=id;this.status=status;this.location=location;this.note=note;this.updatedBy=by;this.createdAt=Instant.now();}
}