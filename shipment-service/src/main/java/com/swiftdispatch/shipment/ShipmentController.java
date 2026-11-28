package com.swiftdispatch.shipment;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.client.RestTemplate;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import java.security.Principal;
import java.util.*;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;

@RestController @RequestMapping("/api/shipments")
public class ShipmentController {
 private final ShipmentRepository repo; private final RestTemplate restTemplate;
 public ShipmentController(ShipmentRepository repo, RestTemplate restTemplate){this.repo=repo;this.restTemplate=restTemplate;}
 @GetMapping("/my") @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
 public List<Map<String,Object>> my(Principal p){return repo.findBySenderEmailIgnoreCaseOrderByCreatedAtDesc(p.getName()).stream().map(this::view).toList();}
 @GetMapping @PreAuthorize("hasRole('ADMIN')")
 public List<Map<String,Object>> all(){return repo.findAll().stream().map(this::view).toList();}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
 public Map<String,Object> create(@RequestBody BookingRequest r,Principal p){
  Shipment s=new Shipment(); s.trackingNumber="SD-"+UUID.randomUUID().toString().substring(0,8).toUpperCase();
  s.senderEmail=p.getName();s.senderName=r.senderName();s.senderPhone=r.senderPhone();s.receiverName=r.receiverName();s.receiverPhone=r.receiverPhone();
  s.origin=required(r.origin(),"origin");s.destination=required(r.destination(),"destination");s.pickupAddress=r.pickupAddress();s.deliveryAddress=r.deliveryAddress();
  s.packageDescription=r.packageDescription();s.serviceLevel=r.serviceLevel()==null?"Standard":r.serviceLevel();s.currentLocation=s.origin;
  Shipment saved=repo.save(s);
  try { restTemplate.postForObject("http://TRACKING-SERVICE/api/tracking/internal/initialize", Map.of("trackingNumber",saved.trackingNumber,"origin",saved.origin,"ownerEmail",saved.senderEmail), Map.class); } catch(Exception ignored) { /* Booking is persisted; production should retry initial tracking via an outbox. */ }
  return view(saved);
 }
 @GetMapping("/{trackingNumber}") @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
 public Map<String,Object> get(@PathVariable String trackingNumber,Principal p){
  Shipment s=repo.findByTrackingNumber(trackingNumber).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Shipment not found"));
  if(!isAdmin()&&!s.senderEmail.equalsIgnoreCase(p.getName()))throw new ResponseStatusException(HttpStatus.FORBIDDEN,"You cannot view another customer's shipment");
  return view(s);
 }
 private boolean isAdmin(){var a=org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();return a!=null&&a.getAuthorities().stream().anyMatch(x->x.getAuthority().equals("ROLE_ADMIN"));}
 private String required(String v,String field){if(v==null||v.isBlank())throw new ResponseStatusException(HttpStatus.BAD_REQUEST,field+" is required");return v;}
 private Map<String,Object> view(Shipment s){Map<String,Object> m=new LinkedHashMap<>();m.put("id",s.trackingNumber);m.put("trackingNumber",s.trackingNumber);m.put("senderName",s.senderName);m.put("senderEmail",s.senderEmail);m.put("receiverName",s.receiverName);m.put("receiverPhone",s.receiverPhone);m.put("origin",s.origin);m.put("destination",s.destination);m.put("pickupAddress",s.pickupAddress);m.put("deliveryAddress",s.deliveryAddress);m.put("packageDescription",s.packageDescription);m.put("serviceLevel",s.serviceLevel);m.put("status",s.status);m.put("currentLocation",s.currentLocation);m.put("progress",s.progress);m.put("date",DateTimeFormatter.ofPattern("MMM dd, yyyy").withZone(ZoneId.of("Asia/Kolkata")).format(s.createdAt));m.put("eta","To be confirmed");m.put("timeline",List.of());return m;}
 public record BookingRequest(String senderName,String senderPhone,String receiverName,String receiverPhone,String origin,String destination,String pickupAddress,String deliveryAddress,String packageDescription,String serviceLevel){}
}
@Configuration class ShipmentClientConfiguration { @Bean @LoadBalanced RestTemplate restTemplate(){ return new RestTemplate(); } }
