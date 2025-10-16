package com.nourproject.library.services;

import com.nourproject.library.dtos.Response;
import com.nourproject.library.dtos.livre.LivreDto;
import com.nourproject.library.dtos.livre.LivreUpdateDto;

public interface LivreService {
    Response getAll();
    Response getOne(Long id);
    Response save(LivreDto dto);
    Response update(Long id, LivreUpdateDto livreUpdateDto);
    Response delete (Long id);
}
