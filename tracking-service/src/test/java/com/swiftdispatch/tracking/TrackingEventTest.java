package com.swiftdispatch.tracking;
import org.junit.jupiter.api.Test;import static org.junit.jupiter.api.Assertions.*;
class TrackingEventTest {
 @Test void eventCapturesCheckpointFields(){TrackingEvent e=new TrackingEvent("SD-TEST1234","In Transit","Suryapet","Truck departed","admin@swiftdispatch.com");assertEquals("SD-TEST1234",e.trackingNumber);assertEquals("In Transit",e.status);assertEquals("Suryapet",e.location);}
}