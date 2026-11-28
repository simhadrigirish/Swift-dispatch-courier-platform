package com.swiftdispatch.notification;
import java.security.Principal;import java.time.ZoneId;import java.time.format.DateTimeFormatter;import java.util.*;
import org.springframework.security.access.prepost.PreAuthorize;import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/notifications")
public class NotificationController {
 private final NotificationRepository repo;public NotificationController(NotificationRepository r){repo=r;}
 @GetMapping("/my") @PreAuthorize("hasRole('CUSTOMER') or hasRole('ADMIN')")
 public List<Map<String,Object>> mine(Principal p){return repo.findByRecipientEmailIgnoreCaseOrderByCreatedAtDesc(p.getName()).stream().map(n->{
  Map<String,Object> m=new LinkedHashMap<>();m.put("id",n.id);m.put("title",n.title);m.put("body",n.body);m.put("trackingNumber",n.trackingNumber);m.put("time",DateTimeFormatter.ofPattern("MMM dd · hh:mm a").withZone(ZoneId.of("Asia/Kolkata")).format(n.createdAt));m.put("kind",n.title.contains("completed")?"green":"blue");return m;
 }).toList();}
}