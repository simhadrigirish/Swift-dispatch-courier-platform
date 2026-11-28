package com.swiftdispatch.auth;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
@SpringBootTest @AutoConfigureMockMvc @ActiveProfiles("test")
class AuthLoginIntegrationTest {
 @Autowired MockMvc mvc;
 @Test void seededCustomerCanLoginAndReceiveJwt() throws Exception {
  mvc.perform(post("/api/auth/login").contentType("application/json")
   .content("{\"email\":\"customer@swiftdispatch.com\",\"password\":\"Demo123!\"}"))
   .andExpect(status().isOk()).andExpect(jsonPath("$.token").isNotEmpty())
   .andExpect(jsonPath("$.role").value("Customer"))
   .andExpect(jsonPath("$.email").value("customer@swiftdispatch.com"));
 }
}
