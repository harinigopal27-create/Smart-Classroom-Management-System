package com.smartclassroom.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.smartclassroom.model.Result;
import com.smartclassroom.service.ResultService;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "*")
public class ResultController {

    private final ResultService resultService;

    public ResultController(ResultService resultService) {
        this.resultService = resultService;
    }

    @GetMapping
    public List<Result> getAllResults() {
        return resultService.getAllResults();
    }

    @PostMapping
    public Result addResult(@RequestBody Result result) {
        return resultService.addResult(result);
    }

    @GetMapping("/{id}")
    public Result getResult(@PathVariable Long id) {
        return resultService.getResultById(id);
    }

    @PutMapping("/{id}")
    public Result updateResult(
            @PathVariable Long id,
            @RequestBody Result result) {

        return resultService.updateResult(id, result);
    }

    @DeleteMapping("/{id}")
    public String deleteResult(@PathVariable Long id) {

        resultService.deleteResult(id);

        return "Result Deleted Successfully";

    }

}