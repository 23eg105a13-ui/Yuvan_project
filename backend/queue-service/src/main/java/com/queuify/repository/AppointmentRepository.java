package com.queuify.repository;

import com.queuify.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByServiceIdAndStatus(Long serviceId, Appointment.Status status);

    List<Appointment> findByServiceIdAndServiceBranchIdAndStatus(Long serviceId, Long branchId, Appointment.Status status);

    List<Appointment> findByStatusOrderByAppointmentTimeAsc(Appointment.Status status);
}
