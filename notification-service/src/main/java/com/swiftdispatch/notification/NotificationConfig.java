package com.swiftdispatch.notification;
import org.springframework.amqp.core.*;import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;import org.springframework.context.annotation.Bean;import org.springframework.context.annotation.Configuration;
@Configuration public class NotificationConfig {
 @Bean TopicExchange shipmentExchange(){return new TopicExchange("swiftdispatch.events");}
 @Bean Queue trackingQueue(){return QueueBuilder.durable("notification.tracking.queue").build();}
 @Bean Binding trackingBinding(Queue trackingQueue,TopicExchange shipmentExchange){return BindingBuilder.bind(trackingQueue).to(shipmentExchange).with("tracking.updated");}
 @Bean Jackson2JsonMessageConverter jsonConverter(){return new Jackson2JsonMessageConverter();}
}