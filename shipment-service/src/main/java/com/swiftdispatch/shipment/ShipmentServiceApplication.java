package com.swiftdispatch.shipment;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication(scanBasePackages={"com.swiftdispatch.shipment","com.swiftdispatch.security"})
public class ShipmentServiceApplication { public static void main(String[] args){SpringApplication.run(ShipmentServiceApplication.class,args);} }