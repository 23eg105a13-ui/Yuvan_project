package com.queuify.config;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaConfig {

    public static final String QUEUE_JOINED_TOPIC = "QUEUE_JOINED";
    public static final String QUEUE_COMPLETED_TOPIC = "QUEUE_COMPLETED";

    @Bean
    public NewTopic queueJoinedTopic() {
        return TopicBuilder.name(QUEUE_JOINED_TOPIC)
                .partitions(3)
                .replicas(1)
                .build();
    }

    @Bean
    public NewTopic queueCompletedTopic() {
        return TopicBuilder.name(QUEUE_COMPLETED_TOPIC)
                .partitions(3)
                .replicas(1)
                .build();
    }
}
