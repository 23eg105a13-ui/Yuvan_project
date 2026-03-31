package com.queuify.config;

import com.queuify.model.Appointment;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class QueueEventHandler {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @KafkaListener(topics = KafkaConfig.QUEUE_JOINED_TOPIC, groupId = "queuify-group")
    public void handleQueueJoined(Appointment appointment) {
        // Push update to all clients interested in this service's queue
        messagingTemplate.convertAndSend("/topic/queue/" + appointment.getService().getId(), appointment);
        // Also push to a general topic for the "Queue Display"
        messagingTemplate.convertAndSend("/topic/queue/updates", appointment);
    }

    @KafkaListener(topics = KafkaConfig.QUEUE_COMPLETED_TOPIC, groupId = "queuify-group")
    public void handleQueueCompleted(Appointment appointment) {
        messagingTemplate.convertAndSend("/topic/queue/" + appointment.getService().getId(), appointment);
        messagingTemplate.convertAndSend("/topic/queue/updates", appointment);
    }
}
