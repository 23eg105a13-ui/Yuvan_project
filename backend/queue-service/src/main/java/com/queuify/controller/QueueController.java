package com.queuify.controller;

import com.queuify.config.KafkaConfig;
import com.queuify.model.Appointment;
import com.queuify.model.Counter;
import com.queuify.model.Service;
import com.queuify.repository.AppointmentRepository;
import com.queuify.repository.CounterRepository;
import com.queuify.repository.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.TimeUnit;

@RestController
@RequestMapping("/api/queue")
@CrossOrigin(origins = "*")
public class QueueController {

    @Autowired
    private KafkaTemplate<String, Object> kafkaTemplate;

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private CounterRepository counterRepository;

    private static final String REDIS_ACTIVE_QUEUE_PREFIX = "active_queue:";

    @GetMapping("/active/{serviceId}")
    public List<Appointment> getActiveQueue(@PathVariable Long serviceId, @RequestParam(required = false) Long branchId) {
        // Try getting from cache first
        String cacheKey = REDIS_ACTIVE_QUEUE_PREFIX + serviceId + (branchId != null ? ":" + branchId : "");
        List<Appointment> cached = (List<Appointment>) redisTemplate.opsForValue().get(cacheKey);
        if (cached != null) return cached;

        List<Appointment> active;
        if (branchId != null) {
            active = appointmentRepository.findByServiceIdAndServiceBranchIdAndStatus(serviceId, branchId, Appointment.Status.PENDING);
        } else {
            active = appointmentRepository.findByServiceIdAndStatus(serviceId, Appointment.Status.PENDING);
        }
        
        redisTemplate.opsForValue().set(cacheKey, active, 5, TimeUnit.MINUTES);
        return active;
    }

    @PostMapping("/book")
    @PreAuthorize("hasRole('USER') or hasRole('STAFF') or hasRole('ADMIN')")
    public Appointment bookAppointment(@RequestBody Appointment appointment) {
        appointment.setAppointmentTime(LocalDateTime.now());
        appointment.setStatus(Appointment.Status.PENDING);
        
        List<Appointment> existing = appointmentRepository.findByServiceIdAndStatus(appointment.getService().getId(),
                Appointment.Status.PENDING);
        appointment.setQueueNumber(existing.size() + 1);
        
        Appointment saved = appointmentRepository.save(appointment);
        
        // Evict cache
        redisTemplate.delete(REDIS_ACTIVE_QUEUE_PREFIX + appointment.getService().getId());
        
        // Publish Event
        kafkaTemplate.send(KafkaConfig.QUEUE_JOINED_TOPIC, saved);
        
        return saved;
    }

    @PatchMapping("/{id}/call")
    @PreAuthorize("hasRole('STAFF') or hasRole('ADMIN')")
    public Appointment callNext(@PathVariable Long id, @RequestParam Long counterId) {
        Appointment appointment = appointmentRepository.findById(id).orElseThrow();
        Counter counter = counterRepository.findById(counterId).orElseThrow();
        appointment.setStatus(Appointment.Status.CALLED);
        appointment.setCounter(counter);
        Appointment saved = appointmentRepository.save(appointment);
        
        // Evict cache
        redisTemplate.delete(REDIS_ACTIVE_QUEUE_PREFIX + appointment.getService().getId());
        
        return saved;
    }

    @PatchMapping("/{id}/complete")
    @PreAuthorize("hasRole('STAFF') or hasRole('ADMIN')")
    public Appointment completeAppointment(@PathVariable Long id) {
        Appointment appointment = appointmentRepository.findById(id).orElseThrow();
        appointment.setStatus(Appointment.Status.COMPLETED);
        Appointment saved = appointmentRepository.save(appointment);
        
        // Evict cache & publish
        redisTemplate.delete(REDIS_ACTIVE_QUEUE_PREFIX + appointment.getService().getId());
        kafkaTemplate.send(KafkaConfig.QUEUE_COMPLETED_TOPIC, saved);
        
        return saved;
    }

    @GetMapping("/services")
    public List<Service> getAllServices(@RequestParam(required = false) Long branchId) {
        if (branchId != null) {
            return serviceRepository.findByBranchId(branchId);
        }
        return serviceRepository.findAll();
    }
}
