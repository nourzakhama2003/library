package com.nourproject.library.controllers;



import com.nourproject.library.dtos.auteur.AuteurDto;
import com.nourproject.library.dtos.Response;
import com.nourproject.library.dtos.auteur.AuteurUpdateDto;
import com.nourproject.library.services.AuteurService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/auteurs")
public class AuteurController {
    private final AuteurService auteurService ;


    @GetMapping
    ResponseEntity<Response> getAll(){
        return ResponseEntity.ok(auteurService.getAll());
    }
    @GetMapping("/{id}")
    ResponseEntity<Response> getOne(@PathVariable(required = true) Long id){
        return ResponseEntity.ok(auteurService.getOne(id));
    }

    @PostMapping
    ResponseEntity<Response> save(@Valid @RequestBody(required = true) AuteurDto dto){
        return ResponseEntity.ok(auteurService.save(dto));
    }
    @PutMapping("/{id}")
    ResponseEntity<Response> update(@PathVariable(required = true)Long id, @RequestBody(required = true) AuteurUpdateDto auteurUpdateDto){
        return ResponseEntity.ok(auteurService.update(id,auteurUpdateDto));
    }
    @DeleteMapping("/{id}")
    ResponseEntity<Response> delete(@PathVariable(required = true) Long id){
        return ResponseEntity.ok(auteurService.delete(id));
    }
}
