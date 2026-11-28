package com.swiftdispatch.tracking;
import org.springframework.amqp.core.*;import org.springframework.amqp.rabbit.connection.ConnectionFactory;import org.springframework.amqp.rabbit.core.RabbitTemplate;import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;import org.springframework.context.annotation.Bean;import org.springframework.context.annotation.Configuration;
@Configuration public class RabbitConfig {
 public static final String EXCHANGE="swiftdispatch.events";
 @Bean TopicExchange shipmentExchange(){return new TopicExchange(EXCHANGE);}
 @Bean Jackson2JsonMessageConverter jsonConverter(){return new Jackson2JsonMessageConverter();}
 @Bean RabbitTemplate rabbitTemplate(ConnectionFactory f,Jackson2JsonMessageConverter c){RabbitTemplate t=new RabbitTemplate(f);t.setMessageConverter(c);return t;}
}