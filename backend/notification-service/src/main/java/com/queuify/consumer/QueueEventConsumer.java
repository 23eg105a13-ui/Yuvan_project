package com.queuify.consumer;

import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import java.util.Map;

@Service
@Slf4j
public class QueueEventConsumer {

    @KafkaListener(topics = "QUEUE_JOINED", groupId = "notification-group")
    public void handleQueueJoined(Map<String, Object> eventData) {
        log.info("Received QUEUE_JOINED event: {}", eventData);
        // Logic to send SMS/Email via Twilio/FCM/Mail
        String customerName = (String) eventData.get("customerName");
        log.info("Sending notification to customer: {}", customerName);
        // actual notification logic would go here
    }

    @KafkaListener(topics = "QUEUE_COMPLETED", groupId = "notification-group")
    public void handleQueueCompleted(Map<String, Object> eventData) {
        log.info("Received QUEUE_COMPLETED event: {}", eventData);
        log.info("Notifying user that their service is complete.");
    }
}
