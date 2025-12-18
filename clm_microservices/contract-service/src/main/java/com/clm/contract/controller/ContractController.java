package com.clm.contract.controller;

import com.clm.contract.entity.Contract;
import com.clm.contract.repository.ContractRepository;
import com.clm.contract.service.ContractService;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;

@RestController
@RequestMapping("/contracts")
public class ContractController {

    private static final Logger logger = LoggerFactory.getLogger(ContractController.class);
    private final ContractService service;

    public ContractController(ContractService service) {
        this.service = service;
    }

    @PostMapping
    public Contract create(@RequestBody Contract contract) {
        logger.info("Received request to create contract: {}", contract.getContractNumber());
        return service.create(contract);
    }

    @GetMapping
    public List<Contract> getAll() {
        return service.findAll();
    }

    @GetMapping("/count")
    public long getContractCount() {
        return service.count();
    }

}
