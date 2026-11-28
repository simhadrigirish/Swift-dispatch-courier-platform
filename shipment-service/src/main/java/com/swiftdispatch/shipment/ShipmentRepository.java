package com.swiftdispatch.shipment;
import java.util.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ShipmentRepository extends JpaRepository<Shipment,Long>{
 List<Shipment> findBySenderEmailIgnoreCaseOrderByCreatedAtDesc(String email);
 Optional<Shipment> findByTrackingNumber(String trackingNumber);
}