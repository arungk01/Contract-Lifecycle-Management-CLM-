package com.clm.contract.service;

import com.clm.contract.entity.Contract;
import com.clm.contract.repository.ContractRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContractService {

    private final ContractRepository repository;

    public ContractService(ContractRepository repository) {
        this.repository = repository;
    }

    public Contract create(Contract contract) {
        contract.setStatus("DRAFT");
        return repository.save(contract);
    }

    public List<Contract> findAll() {
        return repository.findAll();
    }
    
    public long count() {
        return repository.count();
    }
}
