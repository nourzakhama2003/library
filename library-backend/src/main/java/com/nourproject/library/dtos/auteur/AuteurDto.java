package com.nourproject.library.dtos.auteur;



import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;

import com.nourproject.library.dtos.livre.LivreDto;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class AuteurDto {
    Long id;
@NotBlank(message = "le nom est obligatoire")
    String nom;
@NotBlank(message = "le prenom est obligatoire")
    String prenom;

    String auteurImage;

List<LivreDto> livres;
}
