package com.nourproject.library.mappers;

import com.nourproject.library.dtos.auteur.AuteurDto;
import com.nourproject.library.dtos.auteur.AuteurUpdateDto;
import com.nourproject.library.entities.Auteur;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface AuteurMapper {
     @Mapping(target = "livres",ignore = true)
     @Mapping(target = "id",ignore = true)
     Auteur dtotoAuteur(AuteurDto dto);
     AuteurDto auteurToDto(Auteur auteur);
     @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
     void updateAuteur(AuteurUpdateDto dto, @MappingTarget() Auteur auteur);
}
