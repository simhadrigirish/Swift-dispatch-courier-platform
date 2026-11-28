package com.swiftdispatch.notification;
import com.swiftdispatch.security.TrackingEventMessage;

import org.springframework.amqp.rabbit.annotation.RabbitListener;import org.springframework.stereotype.Component;
@Component public class NotificationConsumer {
 private final NotificationRepository repo;
 public NotificationConsumer(NotificationRepository repo){this.repo=repo;}
 @RabbitListener(queues="notification.tracking.queue")
 public void receive(TrackingEventMessage event){
  String title=switch(event.status()){case "Delivered"->"Delivery completed";case "Out for Delivery"->"Out for delivery";case "Delayed"->"Shipment delayed";default->"Shipment progress updated";};
  String recipient = (event.recipientEmail() != null && !event.recipientEmail().isBlank()) ? event.recipientEmail() : event.updatedBy();
  repo.save(new NotificationRecord(recipient,event.trackingNumber(),title,event.trackingNumber()+" · "+event.status()+" at "+event.location()));
  if(!recipient.equalsIgnoreCase(event.updatedBy())){
   repo.save(new NotificationRecord(event.updatedBy(),event.trackingNumber(),title,event.trackingNumber()+" · "+event.status()+" at "+event.location()));
  }
 }
}