package com.swiftdispatch.auth;
import com.swiftdispatch.security.JwtService;
import org.junit.jupiter.api.Test;import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import static org.junit.jupiter.api.Assertions.*;
class AuthControllerTest {
 @Test void passwordEncoderMatchesSeedPassword(){var encoder=new BCryptPasswordEncoder();String hash=encoder.encode("Demo123!");assertTrue(encoder.matches("Demo123!",hash));assertFalse(encoder.matches("wrong",hash));}
 @Test void jwtContainsIdentityAndRole(){var jwt=new JwtService("change-this-demo-secret-key-to-a-long-random-32-byte-value",3600000);String token=jwt.generate("customer@swiftdispatch.com","CUSTOMER","Alex Morgan");var claims=jwt.parse(token);assertEquals("customer@swiftdispatch.com",claims.getSubject());assertEquals("CUSTOMER",claims.get("role"));}
}