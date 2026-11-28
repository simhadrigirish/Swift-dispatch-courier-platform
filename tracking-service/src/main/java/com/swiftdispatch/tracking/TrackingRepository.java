package com.swiftdispatch.tracking;
import java.util.List;import org.springframework.data.jpa.repository.JpaRepository;
public interface TrackingRepository extends JpaRepository<TrackingEvent,Long>{List<TrackingEvent> findByTrackingNumberOrderByCreatedAtAsc(String trackingNumber);}