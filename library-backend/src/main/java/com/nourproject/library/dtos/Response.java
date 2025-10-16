package com.nourproject.library.dtos;


import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.nourproject.library.dtos.auteur.AuteurDto;
import com.nourproject.library.dtos.livre.LivreDto;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;


@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class Response {
    String message;
    int status;
    AuteurDto auteur;
    List<AuteurDto> auteurs;
    LivreDto livre;
    List<LivreDto> livres;
    HashMap<String,String> arguments;
    final LocalDateTime time = LocalDateTime.now();

}
