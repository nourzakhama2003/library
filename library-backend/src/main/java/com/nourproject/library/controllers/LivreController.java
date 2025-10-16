package com.nourproject.library.controllers;




import com.nourproject.library.dtos.Response;
import com.nourproject.library.dtos.livre.LivreDto;
import com.nourproject.library.dtos.livre.LivreUpdateDto;
import com.nourproject.library.services.LivreService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/livres")
public class LivreController {
    private final LivreService livreService;


    @GetMapping
    ResponseEntity<Response> getAll(){
        return ResponseEntity.ok(livreService.getAll());
    }
    @GetMapping("/{id}")
    ResponseEntity<Response> getOne(@PathVariable(required = true) Long id){
        return ResponseEntity.ok(livreService.getOne(id));
    }

    @PostMapping
    ResponseEntity<Response> save(@Valid @RequestBody(required = true) LivreDto dto){
        return ResponseEntity.ok(livreService.save(dto));
    }
    @PutMapping("/{id}")
    ResponseEntity<Response> update(@PathVariable(required = true)Long id, @RequestBody(required = true) LivreUpdateDto livreUpdateDto){
        return ResponseEntity.ok(livreService.update(id,livreUpdateDto));
    }
    @DeleteMapping("/{id}")
    ResponseEntity<Response> delete(@PathVariable(required = true) Long id){
        return ResponseEntity.ok(livreService.delete(id));
    }
}
