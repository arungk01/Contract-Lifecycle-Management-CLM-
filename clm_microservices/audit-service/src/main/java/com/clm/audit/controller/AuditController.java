package com.clm.audit.controller;

import com.clm.audit.entity.AuditLog;
import com.clm.audit.repository.AuditRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/audit")
public class AuditController {

    private final AuditRepository repository;

    public AuditController(AuditRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public void log(@RequestBody String event) {
        repository.save(new AuditLog(event));
    }

    @GetMapping
    public List<AuditLog> getAll() {
        return repository.findAll();
    }
}
