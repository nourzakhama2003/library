package com.nourproject.library.services;

import com.nourproject.library.dtos.auteur.AuteurDto;
import com.nourproject.library.dtos.Response;
import com.nourproject.library.dtos.auteur.AuteurUpdateDto;

public interface AuteurService {
    Response getAll();
    Response getOne(Long id);
    Response save(AuteurDto dto);
    Response update(Long id, AuteurUpdateDto auteurUpdateDto);
    Response delete (Long id);
}
