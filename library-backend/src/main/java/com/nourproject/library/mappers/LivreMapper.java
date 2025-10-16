package com.nourproject.library.mappers;

import com.nourproject.library.dtos.livre.LivreDto;
import com.nourproject.library.dtos.livre.LivreUpdateDto;
import com.nourproject.library.entities.Livre;
import com.nourproject.library.mappers.resolvers.AuteurResolver;
import org.mapstruct.*;

@Mapper(componentModel = "spring",uses = {AuteurMapper.class, AuteurResolver.class})
public interface LivreMapper {

  @Mapping(source="auteurId",target = "auteur")
    Livre dtotoLivre(LivreDto dto);


  @Mapping(source="auteur.id",target ="auteurId")
    LivreDto livreToDto(Livre l);
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateLivre(LivreUpdateDto livreUpdateDto, @MappingTarget() Livre l);
}
