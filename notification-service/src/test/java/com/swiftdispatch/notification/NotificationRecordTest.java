package com.swiftdispatch.notification;
import org.junit.jupiter.api.Test;import static org.junit.jupiter.api.Assertions.*;
class NotificationRecordTest {
 @Test void notificationStoresShipmentAndRecipient(){NotificationRecord n=new NotificationRecord("customer@example.com","SD-TEST1234","Shipment progress updated","At sorting hub");assertEquals("customer@example.com",n.recipientEmail);assertEquals("SD-TEST1234",n.trackingNumber);}
}