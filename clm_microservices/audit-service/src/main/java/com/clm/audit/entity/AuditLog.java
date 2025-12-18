package com.clm.audit.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

@Entity
public class AuditLog {

    @Id
    @GeneratedValue
    private Long id;

    private String event;

    public AuditLog() {}

    public AuditLog(String event) {
        this.event = event;
    }

    public Long getId() {
        return id;
    }

    public String getEvent() {
        return event;
    }

    public void setEvent(String event) {
        this.event = event;
    }
}
