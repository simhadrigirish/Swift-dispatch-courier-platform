package com.swiftdispatch.shipment;
import org.junit.jupiter.api.Test;import static org.junit.jupiter.api.Assertions.*;
class ShipmentRepositoryTest {
 @Test void newShipmentHasInitialProcessingState(){Shipment s=new Shipment();s.trackingNumber="SD-TEST1234";s.origin="Vijayawada";s.destination="Hyderabad";assertEquals("Processing",s.status);assertEquals(10,s.progress);}
}