package com.queuify.util;

import com.queuify.model.ERole;
import com.queuify.model.Role;
import com.queuify.model.Service;
import com.queuify.repository.RoleRepository;
import com.queuify.repository.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    RoleRepository roleRepository;

    @Autowired
    ServiceRepository serviceRepository;

    @Override
    public void run(String... args) throws Exception {
        if (roleRepository.findByName(ERole.ROLE_USER).isEmpty()) {
            roleRepository.save(new Role(ERole.ROLE_USER));
        }
        if (roleRepository.findByName(ERole.ROLE_STAFF).isEmpty()) {
            roleRepository.save(new Role(ERole.ROLE_STAFF));
        }
        if (roleRepository.findByName(ERole.ROLE_ADMIN).isEmpty()) {
            roleRepository.save(new Role(ERole.ROLE_ADMIN));
        }

        if (serviceRepository.findAll().isEmpty()) {
            serviceRepository
                    .save(new Service("General Consultation", "Standard medical checkup and consultation.", 15));
            serviceRepository.save(new Service("Banking Services", "Account opening, deposits, and withdrawals.", 20));
            serviceRepository.save(new Service("Pharmacy", "Prescription pickup and medicine counseling.", 10));
        }
    }
}
