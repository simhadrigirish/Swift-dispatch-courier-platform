package com.swiftdispatch.security;
public record TrackingEventMessage(String trackingNumber,String status,String location,String note,String updatedBy,String timestamp,String recipientEmail) {
 public TrackingEventMessage(String trackingNumber,String status,String location,String note,String updatedBy,String timestamp) {
  this(trackingNumber,status,location,note,updatedBy,timestamp,updatedBy);
 }
}