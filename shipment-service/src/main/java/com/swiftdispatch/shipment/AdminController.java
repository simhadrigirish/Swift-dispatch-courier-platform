package com.swiftdispatch.shipment;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/admin")
public class AdminController {
 private final ShipmentRepository repo;
 public AdminController(ShipmentRepository repo){this.repo=repo;}
 @GetMapping("/summary") @PreAuthorize("hasRole('ADMIN')")
 public Map<String,Object> summary(){var all=repo.findAll();return Map.of("totalShipments",all.size(),"processing",all.stream().filter(s->s.status.equals("Processing")).count(),"inTransit",all.stream().filter(s->s.status.equals("In Transit")).count(),"delivered",all.stream().filter(s->s.status.equals("Delivered")).count());}
}