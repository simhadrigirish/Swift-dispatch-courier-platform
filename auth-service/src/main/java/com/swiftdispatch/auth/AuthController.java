package com.swiftdispatch.auth;
import com.swiftdispatch.security.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.Map;
@RestController @RequestMapping("/api/auth")
public class AuthController {
 private final UserRepository users; private final PasswordEncoder encoder; private final JwtService jwt;
 public AuthController(UserRepository users,PasswordEncoder encoder,JwtService jwt){this.users=users;this.encoder=encoder;this.jwt=jwt;}
 @PostMapping("/login") public Map<String,Object> login(@RequestBody LoginRequest request){
  var user=users.findByEmailIgnoreCase(request.email()==null?"":request.email()).orElseThrow(()->new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Invalid email or password"));
  if(!encoder.matches(request.password()==null?"":request.password(),user.passwordHash))throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Invalid email or password");
  String token=jwt.generate(user.email,user.role,user.name);
  return Map.of("token",token,"role",user.role.equalsIgnoreCase("ADMIN")?"Admin":"Customer","name",user.name,"email",user.email);
 }
 @PostMapping("/register") @ResponseStatus(HttpStatus.CREATED) public Map<String,Object> register(@RequestBody RegisterRequest request){
  if(request.email()==null||request.email().isBlank()||request.password()==null||request.password().isBlank()||request.name()==null||request.name().isBlank())
   throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Name, email, and password are required");
  if(users.findByEmailIgnoreCase(request.email().trim()).isPresent())
   throw new ResponseStatusException(HttpStatus.CONFLICT,"Email is already registered");
  String role="ADMIN".equalsIgnoreCase(request.role())?"ADMIN":"CUSTOMER";
  var user=users.save(new UserAccount(request.email().trim().toLowerCase(),request.name().trim(),encoder.encode(request.password()),role));
  String token=jwt.generate(user.email,user.role,user.name);
  return Map.of("token",token,"role",user.role.equalsIgnoreCase("ADMIN")?"Admin":"Customer","name",user.name,"email",user.email);
 }
 public record LoginRequest(String email,String password){}
 public record RegisterRequest(String name,String email,String password,String role){}
}