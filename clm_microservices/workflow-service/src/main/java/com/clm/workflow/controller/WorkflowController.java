package com.clm.workflow.controller;

import org.camunda.bpm.engine.RuntimeService;
import org.camunda.bpm.engine.TaskService;
import org.camunda.bpm.engine.task.Task;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/workflow")
public class WorkflowController {

    private final RuntimeService runtimeService;
    private final TaskService taskService;

    public WorkflowController(RuntimeService runtimeService, TaskService taskService) {
        this.runtimeService = runtimeService;
        this.taskService = taskService;
    }

    @PostMapping("/start")
    public String startWorkflow() {
        runtimeService.startProcessInstanceByKey("ContractApprovalProcess");
        return "Workflow started";
    }

    @PostMapping("/decision")
    public String decision(@RequestParam boolean approved) {
        Task task = taskService.createTaskQuery()
                .taskName("Review Contract")
                .singleResult();

        taskService.complete(task.getId(), Map.of("approved", approved));
        return approved ? "Approved" : "Rejected";
    }
}
