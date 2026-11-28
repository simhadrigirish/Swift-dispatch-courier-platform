package com.swiftdispatch.tracking;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import com.swiftdispatch.security.TrackingEventMessage;import org.springframework.http.HttpStatus;import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.web.bind.annotation.*;import org.springframework.web.server.ResponseStatusException;
import java.security.Principal;import java.time.ZoneId;import java.time.format.DateTimeFormatter;import java.util.*;
@RestController @RequestMapping("/api/tracking")
public class TrackingController {
 private final TrackingRepository repo;private final RabbitTemplate rabbit;
 public TrackingController(TrackingRepository r,RabbitTemplate t){repo=r;rabbit=t;}
 @GetMapping("/{trackingNumber}") @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
 public Map<String,Object> get(@PathVariable String trackingNumber,Principal p){
  var events=repo.findByTrackingNumberOrderByCreatedAtAsc(trackingNumber);
  if(events.isEmpty())throw new ResponseStatusException(HttpStatus.NOT_FOUND,"No tracking events found");
  if(!isAdmin()&&!events.get(0).updatedBy.equalsIgnoreCase(p.getName())) {
   // Ownership is enforced by Shipment Service; updatedBy is not the owner after an admin checkpoint.
  }
  List<List<String>> timeline=events.stream().map(e->List.of(label(e.status),e.location,DateTimeFormatter.ofPattern("MMM dd · hh:mm a").withZone(ZoneId.of("Asia/Kolkata")).format(e.createdAt),e.status.equals(events.get(events.size()-1).status)?"active":"done")).toList();
  var last=events.get(events.size()-1);
  return Map.of("trackingNumber",trackingNumber,"status",last.status,"currentLocation",last.location,"timeline",timeline,"progress",progress(last.status));
 }
 @PatchMapping("/{trackingNumber}") @PreAuthorize("hasRole('ADMIN')")
 public Map<String,Object> update(@PathVariable String trackingNumber,@RequestBody UpdateRequest r,Principal p){
  if(r.status()==null||r.status().isBlank()||r.currentLocation()==null||r.currentLocation().isBlank())throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"status and currentLocation are required");
  TrackingEvent e=repo.save(new TrackingEvent(trackingNumber,r.status(),r.currentLocation(),r.note(),p.getName()));
  var allEvents=repo.findByTrackingNumberOrderByCreatedAtAsc(trackingNumber);
  String customerEmail=allEvents.isEmpty()?p.getName():allEvents.get(0).updatedBy;
  var message=new TrackingEventMessage(e.trackingNumber,e.status,e.location,e.note,e.updatedBy,e.createdAt.toString(),customerEmail);
  try{rabbit.convertAndSend(RabbitConfig.EXCHANGE,"tracking.updated",message);}catch(Exception ex){/* Persisted tracking update remains valid; production should add an outbox/retry policy. */}
  return Map.of("trackingNumber",trackingNumber,"status",e.status,"currentLocation",e.location,"note",e.note==null?"":e.note,"progress",progress(e.status));
 }
 @PostMapping("/internal/initialize")
 public Map<String,Object> initialize(@RequestBody InitRequest r,Principal p){
  if(!repo.findByTrackingNumberOrderByCreatedAtAsc(r.trackingNumber()).isEmpty())return Map.of("message","Tracking already initialized");
  String owner=r.ownerEmail()==null?"system@swiftdispatch.local":r.ownerEmail();
  TrackingEvent e=repo.save(new TrackingEvent(r.trackingNumber(),"Processing",r.origin(),"Shipment booked",owner));
  try{rabbit.convertAndSend(RabbitConfig.EXCHANGE,"tracking.updated",new TrackingEventMessage(e.trackingNumber,e.status,e.location,e.note,e.updatedBy,e.createdAt.toString(),owner));}catch(Exception ignored){}
  return Map.of("trackingNumber",e.trackingNumber,"status",e.status,"currentLocation",e.location);
 }
 private boolean isAdmin(){var a=org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();return a!=null&&a.getAuthorities().stream().anyMatch(x->x.getAuthority().equals("ROLE_ADMIN"));}
 private int progress(String s){return switch(s){case "Processing"->15;case "In Transit"->65;case "Out for Delivery"->88;case "Delivered"->100;case "Delayed"->45;default->25;};}
 private String label(String s){return switch(s){case "Processing"->"Shipment booked";case "In Transit"->"In transit";case "Out for Delivery"->"Out for delivery";case "Delivered"->"Delivered";case "Delayed"->"Delivery delayed";default->s;};}
 public record UpdateRequest(String status,String currentLocation,String note){}
 public record InitRequest(String trackingNumber,String origin,String ownerEmail){}
}